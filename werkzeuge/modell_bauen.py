# Baut koerper.json aus den Geometriedaten des Projekts human-atlas (BodyParts3D 4.0).
#
#   pip install numpy scipy fast-simplification
#   git clone --depth 1 https://github.com/ashemag/human-atlas
#   python werkzeuge/modell_bauen.py human-atlas/public/models koerper.json
#
# Bänder, Menisken, Gelenklippen und Knorpelflächen kommen aus gelenke.py daneben.
# Nur nötig, wenn das Körpermodell selbst geändert werden soll.
import json,sys,re,base64,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, fast_simplification as fs
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
from scipy.sparse import coo_matrix
import gelenke as G_
D=sys.argv[1]; A=json.load(open(D+'/atlas.json')); B={}
def load(p):
    b=B.setdefault(p['chunk'],open(f"{D}/body-{p['chunk']}.bin",'rb').read())
    v=np.frombuffer(b,np.float32,p['vertexCount']*3,p['positions']).reshape(-1,3).astype(float)
    f=np.frombuffer(b,np.uint32,p['indexCount'],p['indices']).reshape(-1,3).astype(int)
    _,i,r=np.unique(np.round(v,5),axis=0,return_index=True,return_inverse=True);f=r.ravel()[f];f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])];return v[i],f
# thighU/uarmU: Oberschenkel und Oberarm ohne Drehung um die Längsachse, für weiche Übergänge an Hüfte und Schulter
SEG=['pelvis','lumbar','chest','neck','head']+[s+k for k in 'DG' for s in ('scap','uarm','farm','hand','thigh','shank','foot')]
SEG+=['thighUD','thighUG','uarmUD','uarmUG','zehD','zehG','patD','patG','elleD','elleG','speiD','speiG'];SI={s:i for i,s in enumerate(SEG)}
from scipy.sparse import diags
from scipy.sparse.linalg import splu
from scipy.sparse.csgraph import connected_components
# Muskeln: Muster, Gruppe, Anzeigename, Segmente, Dreiecke, Faser (a Achse, f Fächer zum Ansatz)
M=[l.split('|') for l in '''clavicular part of deltoid|delta|Deltamuskel, Schlüsselbeinteil|scap uarm|700|f
acromial part of deltoid|delta|Deltamuskel, Schulterdachteil|scap uarm|686|f
spinal part of deltoid|deltp|Deltamuskel, Schulterblattteil|scap uarm|700|f
clavicular part of pectoralis major|pec|Großer Brustmuskel, Schlüsselbeinteil|T scap uarm|800|f
sternocostal part of pectoralis major|pec|Großer Brustmuskel, Brustbein-Rippen-Teil|T uarm|1400|f
abdominal part of pectoralis major|pec|Großer Brustmuskel, Bauchteil|T uarm|500|f
pectoralis minor||Kleiner Brustmuskel|T scap|700|f
subclavius||Unterschlüsselbeinmuskel|T scap|300|a
serratus anterior|serr|Vorderer Sägemuskel|T scap|3400|a
long head of biceps brachii|bic|Bizeps, langer Kopf|scap uarm farm|492|a
short head of biceps brachii|bic|Bizeps, kurzer Kopf|scap uarm farm|700|a
brachialis|bic|Oberarmmuskel (Brachialis)|uarm farm|600|a
coracobrachialis||Hakenarmmuskel|scap uarm|280|a
flexor carpi radialis|ffl|Speichenseitiger Handbeuger|uarm farm hand|312|a
palmaris longus|ffl|Langer Hohlhandmuskel|uarm farm hand|600|a
humeral head of flexor carpi ulnaris|ffl|Ellenseitiger Handbeuger, Oberarmkopf|uarm farm hand|500|a
ulnar head of flexor carpi ulnaris|ffl|Ellenseitiger Handbeuger, Ellenkopf|uarm farm hand|600|a
flexor digitorum superficialis|ffl|Oberflächlicher Fingerbeuger|uarm farm hand|1300|a
flexor digitorum profundus|ffl|Tiefer Fingerbeuger|farm hand|900|a
flexor pollicis longus||Langer Daumenbeuger|farm hand|500|a
extensor carpi radialis longus|fex|Langer speichenseitiger Handstrecker|uarm farm hand|500|a
extensor carpi radialis brevis|fex|Kurzer speichenseitiger Handstrecker|uarm farm hand|500|a
extensor carpi ulnaris|fex|Ellenseitiger Handstrecker|uarm farm hand|600|a
extensor digitorum|fex|Fingerstrecker|uarm farm hand|900|a
extensor digiti minimi|fex|Kleinfingerstrecker|uarm farm hand|314|a
extensor indicis||Zeigefingerstrecker|farm hand|300|a
extensor pollicis longus||Langer Daumenstrecker|farm hand|400|a
extensor pollicis brevis||Kurzer Daumenstrecker|farm hand|350|a
abductor pollicis longus||Langer Daumenabspreizer|farm hand|450|a
brachioradialis||Oberarmspeichenmuskel|uarm farm|700|a
humeral head of pronator teres||Runder Einwärtsdreher|uarm farm|500|a
pronator quadratus||Viereckiger Einwärtsdreher|farm|300|a
supinator||Auswärtsdreher|uarm farm|400|a
anconeus||Knorrenmuskel|uarm farm|350|f
abductor pollicis brevis||Kurzer Daumenabspreizer|hand|250|a
opponens pollicis||Daumengegensteller|hand|250|a
abductor digiti minimi of hand||Kleinfingerabspreizer|hand|220|a
transverse head of adductor pollicis||Daumenanzieher|hand|250|f
set of dorsal interossei of hand||Zwischenknochenmuskeln der Hand|hand|600|a
descending part of trapezius|trap|Trapezmuskel, oberer Teil|T scap|900|f
transverse part of trapezius|trap|Trapezmuskel, mittlerer Teil|T scap|800|a
ascending part of trapezius|trap|Trapezmuskel, unterer Teil|T scap|900|f
rhomboid major|trap|Großer Rautenmuskel|T scap|700|a
rhomboid minor|trap|Kleiner Rautenmuskel|T scap|400|a
levator scapulae||Schulterblattheber|T scap|500|a
infraspinatus muscle|infra|Untergrätenmuskel (Infraspinatus)|scap uarm|536|f
teres minor|infra|Kleiner Rundmuskel (Teres minor)|scap uarm|372|a
supraspinatus||Obergrätenmuskel (Supraspinatus)|scap uarm|564|f
subscapularis||Unterschulterblattmuskel (Subscapularis)|scap uarm|700|f
teres major|lat|Großer Rundmuskel (Teres major)|scap uarm|600|a
long head of triceps brachii|tri|Trizeps, langer Kopf|scap uarm farm|560|a
lateral head of triceps brachii|tri|Trizeps, seitlicher Kopf|uarm farm|800|a
medial head of triceps brachii|tri|Trizeps, mittlerer Kopf|uarm farm|372|a
iliocostalis lumborum|ere|Rückenstrecker, Darmbein-Rippen-Teil (Lende)|T|1000|a
iliocostalis thoracis|ere|Rückenstrecker, Darmbein-Rippen-Teil (Brust)|T|800|a
longissimus thoracis|ere|Rückenstrecker, längster Teil|T|1600|a
spinalis thoracis|ere|Rückenstrecker, Dornteil|T|700|a
semispinalis capitis||Halbdornmuskel des Kopfes|T|600|a
splenius capitis||Riemenmuskel des Kopfes|T|600|a
splenius cervicis||Riemenmuskel des Halses|T|500|a
sternocleidomastoid||Kopfwender|T|700|a
scalenus anterior||Vorderer Treppenmuskel|T|300|a
scalenus medius||Mittlerer Treppenmuskel|T|400|a
sternohyoid||Brustbein-Zungenbein-Muskel|T|300|a
external oblique|obl|Äußerer schräger Bauchmuskel|T|3600|o
gluteus maximus|gmax|Großer Gesäßmuskel|T thigh|1200|f
gluteus medius|gmed|Mittlerer Gesäßmuskel|T thigh|1100|f
gluteus minimus|gmed|Kleiner Gesäßmuskel|T thigh|800|f
piriformis||Birnenförmiger Muskel|T thigh|400|a
quadratus femoris||Viereckiger Schenkelmuskel|T thigh|350|a
tensor fasciae latae||Schenkelbindenspanner|T thigh|500|a
iliacus|ilio|Darmbeinmuskel (Iliacus)|T thigh|1100|f
psoas major|ilio|Großer Lendenmuskel (Psoas)|T thigh|1100|a
rectus femoris|quad|Gerader Schenkelmuskel (Rectus femoris)|T thigh pat|1100|a
vastus lateralis|quad|Äußerer Schenkelmuskel (Vastus lateralis)|thigh pat|1300|a
vastus medialis|quad|Innerer Schenkelmuskel (Vastus medialis)|thigh pat|1000|a
vastus intermedius|quad|Mittlerer Schenkelmuskel (Vastus intermedius)|thigh pat|800|a
sartorius||Schneidermuskel|T thigh shank|756|a
adductor longus|add|Langer Schenkelanzieher|T thigh|560|f
adductor brevis|add|Kurzer Schenkelanzieher|T thigh|500|f
adductor magnus|add|Großer Schenkelanzieher|T thigh|1200|a
adductor minimus|add|Kleinster Schenkelanzieher|T thigh|500|f
gracilis|add|Schlanker Muskel (Gracilis)|T thigh shank|600|a
pectineus|add|Kammmuskel|T thigh|500|a
long head of biceps femoris|ham|Zweiköpfiger Schenkelmuskel, langer Kopf|T thigh shank|900|a
short head of biceps femoris|ham|Zweiköpfiger Schenkelmuskel, kurzer Kopf|thigh shank|480|a
semitendinosus|ham|Halbsehnenmuskel|T thigh shank|596|a
semimembranosus|ham|Plattsehnenmuskel|T thigh shank|900|a
popliteus||Kniekehlenmuskel|thigh shank|300|a
lateral head of gastrocnemius|calf|Zwillingswadenmuskel, äußerer Kopf|thigh shank foot|738|a
medial head of gastrocnemius|calf|Zwillingswadenmuskel, innerer Kopf|thigh shank foot|800|a
soleus|calf|Schollenmuskel|shank foot|900|a
tibialis anterior|tib|Vorderer Schienbeinmuskel|shank foot|766|a
extensor digitorum longus||Langer Zehenstrecker|shank foot zeh|900|a
extensor hallucis longus||Langer Großzehenstrecker|shank foot zeh|450|a
fibularis longus||Langer Wadenbeinmuskel|shank foot|700|a
fibularis brevis||Kurzer Wadenbeinmuskel|shank foot|500|a
tibialis posterior||Hinterer Schienbeinmuskel|shank foot|800|a
flexor digitorum longus||Langer Zehenbeuger|shank foot zeh|700|a
flexor hallucis longus||Langer Großzehenbeuger|shank foot zeh|560|a
extensor hallucis brevis||Kurzer Großzehenstrecker|foot zeh|250|a
abductor hallucis||Großzehenabspreizer|foot zeh|350|a
abductor digiti minimi of foot||Kleinzehenabspreizer|foot zeh|350|a
flexor digitorum brevis||Kurzer Zehenbeuger|foot zeh|400|a
calcaneal tendon|=calf|Achillessehne|shank foot|500|t
linea alba|=|Linea alba (Sehnennaht)|T|400|t
iliotibial tract|=|Sehnenstrang am Oberschenkel (Tractus iliotibialis)|T thigh shank|700|t'''.split('\n')]
MM={m[0]:m for m in M}
def side(n,v):
    if re.search(r'\bright\b',n,re.I):return 'D'
    if re.search(r'\bleft\b',n,re.I):return 'G'
    return 'D' if v[:,0].mean()<0 else 'G'
def boneseg(n,c):
    x,y,z=c;n=n.lower();s='D' if x<0 else 'G'
    if re.search('femur',n):return 'thigh'+s
    if re.search('tibia$|fibula$|interosseous membrane of (left|right) leg',n):return 'shank'+s
    if re.search('patella',n):return 'pat'+s
    if y<.09:return ('zeh' if re.search('phalanx',n) else 'foot')+s
    if re.search('radius|ulna|membrane of (left|right) forearm',n):return 'farm'+s
    if re.search('humerus',n):return 'uarm'+s
    if re.search('scapula$|clavicle',n):return 'scap'+s
    if y<.9 and abs(x)>.2:return 'hand'+s
    if re.search('hip bone|sacrum|coccy',n):return 'pelvis'
    if re.search('vertebra|disk|atlas$|axis$',n):return 'spine'
    if re.search(r'\brib\b|sternum|manubrium|xiphoid|costal cart',n):return 'chest'
    if y>1.5 and re.search('bone|mandible|maxilla|vomer|ethmoid|tooth',n):return 'head'
def spinew(y):
    k=[1.0,1.08,1.17,1.40,1.47,1.53,1.57];w=np.zeros((len(y),5))
    T=np.array([[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,.5,.5],[0,0,0,0,1]],float)
    for j in range(5):w[:,j]=np.interp(y,k,T[:,j])
    return w
bones=[];mus=[];have=set();raw={}
for p in A['parts']:
    n=re.sub(r'\b(left|right) ','',p['name'],flags=re.I).lower().strip()
    if n in MM:
        v,f=load(p);s=side(p['name'],v)
        if (n,s) in have and n not in('flexor digitorum superficialis','extensor carpi ulnaris'):continue
        have.add((n,s));mus.append((MM[n],s,v,f));raw[(n,s)]=v
    elif p['system'] in('skeletal','connective'):
        b=np.array(p['bounds']);g=boneseg(p['name'],b.mean(0))
        if g:
            v,f=load(p);bones.append((p['name'],g,v,f))
print('fehlend',[k for k in MM if (k,'D') not in have or (k,'G') not in have])
def joints():
    J={};bn={n:v for n,_,v,_ in bones}
    def sph(q):
        a=np.c_[2*q,np.ones(len(q))];r=np.linalg.lstsq(a,(q**2).sum(1),rcond=None)[0];return r[:3]
    for S,k in(('Right','D'),('Left','G')):
        fe=bn[S+' femur'];q=fe[fe[:,1]>fe[:,1].max()-.05];m=np.abs(q[:,0]);J['thigh'+k]=sph(q[m<m.min()+.032])
        q=fe[fe[:,1]<fe[:,1].min()+.035];J['shank'+k]=q.mean(0)+[0,.006,0]
        q=bn[S+' talus'];J['foot'+k]=q.mean(0)+[0,.004,0]
        h=bn[S+' humerus'];q=h[h[:,1]>h[:,1].max()-.045];m=np.abs(q[:,0]);J['uarm'+k]=sph(q[m<m.min()+.028])
        q=h[h[:,1]<h[:,1].min()+.025];J['farm'+k]=q.mean(0)
        J['hand'+k]=np.vstack([bn[S+' scaphoid'],bn[S+' lunate']]).mean(0)
        c=bn[S+' clavicle'];m=np.abs(c[:,0]);J['scap'+k]=c[m<m.min()+.012].mean(0)
    for S,k in(('Right','D'),('Left','G')):
        kopf=lambda i:(lambda v:v[v[:,2]>v[:,2].max()-.010].mean(0))(bn[S+' '+i+' metatarsal bone']);a,b=kopf('first'),kopf('fifth');J['zeh'+k]=(a+b)/2;J['zeha'+k]=(a-b)/np.linalg.norm(a-b);J['pat'+k]=J['shank'+k]
    J['pelvis']=(J['thighD']+J['thighG'])/2;J['lumbar']=np.array([0,1.02,-.045]);J['chest']=np.array([0,1.14,-.045]);J['neck']=np.array([0,1.42,-.05]);J['head']=np.array([0,1.555,-.03])
    return J
J=joints();print({k:np.round(v,3).tolist() for k,v in J.items()})
# Fehlende Muskeln auf der Rumpfoberfläche nachmodelliert
dense=np.vstack([v for n,g,v,f in bones if g in('chest','pelvis','spine')]+[raw[(n,s)] for s in 'DG' for n in('external oblique','serratus anterior','longissimus thoracis','iliocostalis lumborum','iliocostalis thoracis','spinalis thoracis')])
def shell(top,base):
    a,b=top.shape[:2];n=a*b;v=np.vstack([top.reshape(-1,3),base.reshape(-1,3)]);f=[]
    q=lambda i,j,o=0:i*b+j+o
    for i in range(a-1):
        for j in range(b-1):
            f+=[[q(i,j),q(i+1,j),q(i,j+1)],[q(i+1,j),q(i+1,j+1),q(i,j+1)],[q(i,j,n),q(i,j+1,n),q(i+1,j,n)],[q(i+1,j,n),q(i,j+1,n),q(i+1,j+1,n)]]
    e=[(i,0) for i in range(a)]+[(a-1,j) for j in range(1,b)]+[(i,b-1) for i in range(a-2,-1,-1)]+[(0,j) for j in range(b-2,0,-1)]
    for x,y in zip(e,e[1:]+e[:1]):f+=[[q(*x),q(*x,n),q(*y)],[q(*y),q(*x,n),q(*y,n)]]
    return v,np.array(f)
def rectus(sg):
    H=np.full((90,40),-9.);q=dense[(np.abs(dense[:,0])<.12)&(dense[:,1]>.84)&(dense[:,1]<1.29)&(dense[:,2]>-.02)]
    iy=((q[:,1]-.84)/.005).astype(int).clip(0,89);ix=(np.abs(q[:,0])/.003).astype(int).clip(0,39);np.maximum.at(H,(iy,ix),q[:,2])
    m=(H>-5).astype(float);H=np.where(m>0,H,0);H=gaussian_filter(H,(3,3))/np.maximum(gaussian_filter(m,(3,3)),1e-3)
    ny,nx=64,14;y=np.linspace(.872,1.262,ny);u=np.linspace(0,1,nx);inn=np.interp(y,[.87,.95,1.1,1.26],[.003,.004,.008,.016]);out=np.interp(y,[.87,.92,1.02,1.12,1.21,1.262],[.018,.04,.061,.068,.07,.055])
    top=np.zeros((ny,nx,3));base=top.copy()
    for i in range(ny):
        for j in range(nx):
            x=inn[i]+(out[i]-inn[i])*u[j];z=H[int((y[i]-.84)/.005),min(39,int(x/.003))]
            cut=1-.62*sum(np.exp(-((y[i]-c-.006*u[j])/.0065)**2) for c in(1.075,1.135,1.195))
            t=.0085*(np.clip(4*u[j]*(1-u[j]),0,1)**.45)*cut*np.interp(y[i],[.872,.91,1.24,1.262],[.4,1,1,.3])
            top[i,j]=[sg*x,y[i],z+.0015+t];base[i,j]=[sg*x,y[i],z-.001]
    return shell(top,base)
def lat(sg,k):
    zc=-.01;q=dense[(dense[:,1]>.98)&(dense[:,1]<1.34)&(sg*dense[:,0]>-.02)];th=np.arctan2(sg*q[:,0],-(q[:,2]-zc));r=np.hypot(q[:,0],q[:,2]-zc)
    R=np.zeros((37,40));iy=((q[:,1]-.98)/.01).astype(int).clip(0,36);it=((th+.1)/.06).astype(int);ok=(it>=0)&(it<40);np.maximum.at(R,(iy[ok],it[ok]),r[ok])
    m=(R>0).astype(float);R=gaussian_filter(R,(1.6,1.4))/np.maximum(gaussian_filter(m,(1.6,1.4)),1e-3)
    from scipy.ndimage import map_coordinates
    rad=lambda t,y:map_coordinates(R,[[(y-.98)/.01-.5],[(t+.1)/.06-.5]],order=1,mode='nearest')[0]
    I=J['uarm'+k]+np.array([-sg*.012,-.045,.008]);na,nb=30,34;top=np.zeros((na,nb,3));base=top.copy()
    for i,u in enumerate(np.linspace(0,1,na)):
        if u<.62:o=(0.03,np.interp(u,[0,.62],[1.285,1.045]))
        else:o=(np.interp(u,[.62,1],[.03,1.12]),np.interp(u,[.62,.8,1],[1.045,1.03,1.045]))
        E=(np.interp(u,[0,1],[1.12,1.55]),np.interp(u,[0,1],[1.285,1.225]))
        for j,s in enumerate(np.linspace(0,1,nb)):
            q=min(1,s/.74);t=o[0]+(E[0]-o[0])*q;y=o[1]+(E[1]-o[1])*q**1.25;rr=rad(t,y)+.0055
            P=np.array([sg*np.sin(t)*rr,y,zc-np.cos(t)*rr]);n=np.array([sg*np.sin(t),0,-np.cos(t)])
            if s>.74:
                w=(s-.74)/.26;Q=I+np.array([0,.012-.03*u,0]);C=P+np.array([sg*.02,.03,-.004]);P=(1-w)**2*P+2*w*(1-w)*C+w*w*Q
            th_=.002+.0075*np.sin(np.pi*min(1,.12+s*.8))*np.clip(4*u*(1-u)+.25,0,1)
            if u in(0.,1.) or s in(0.,1.):th_=.0008
            top[i,j]=P+n*th_;base[i,j]=P-n*.001
    sp=np.tile(np.repeat(np.linspace(0,1,nb)[None],na,0).ravel(),2);return *shell(top,base),I,sp
for k,sg in(('D',-1),('G',1)):
    v,f=rectus(sg);mus.append((['rectus abdominis*','rect','Gerader Bauchmuskel (nachmodelliert)','T','99999','a'],k,v,f))
    v,f,I,LS=lat(sg,k);mus.append((['latissimus*','lat','Breiter Rückenmuskel (nachmodelliert)','T uarm','99999','f'],k,v,f))
def simp(v,f,t):
    if len(f)<=t*1.05:return v,f
    a,b=fs.simplify(v.astype(np.float32),f.astype(np.int32),target_reduction=1-t/len(f),agg=5);u,r=np.unique(b,return_inverse=True);return a[u].astype(float),r.reshape(-1,3)
# Stützpunkte je Segment für die Bewegungsgewichte
pts={};
for n,g,v,f in bones:
    pts.setdefault('T' if g in('pelvis','chest','spine','head') else g,[]).append(v[::2])
tree={k:cKDTree(np.vstack(v)) for k,v in pts.items()}
P=[];V=[];F=[];Fi=[];SK=[];SW=[];TE=[];ID=[];MP=[];off=0
def emit(info,v,f,W,fib,ten):
    global off
    if info['k']!='B':
        W=W.copy()
        for k in 'DG':
            for g,p,q,e in(('thigh','thigh','shank',.62),('uarm','uarm','farm',.80)):
                A0=J[p+k];d=J[q+k]-A0;t=np.clip(((v-A0)@d)/(d@d)/e,0,1);t=t*t*(3-2*t);w=W[:,SI[g+k]].copy();W[:,SI[g+'U'+k]]=w*(1-t);W[:,SI[g+k]]=w*t
    # Unterarm: am Ellenbogen ohne Drehung (elle), zur Hand hin mit voller Drehung (spei), so kreuzt die Speiche über die Elle
    W=W.copy()
    for k in 'DG':
        w=W[:,SI['farm'+k]]
        if w.any() and 'z' not in info:
            A0=J['farm'+k];d=J['hand'+k]-A0;t=np.clip((((v-A0)@d)/(d@d)-.08)/.86,0,1);w=w.copy();W[:,SI['elle'+k]]=w*np.clip(1-2*t,0,1);W[:,SI['spei'+k]]=w*np.clip(2*t-1,0,1);W[:,SI['farm'+k]]=w*(1-np.abs(2*t-1))
    o=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,o,1);w/=w.sum(1,keepdims=True);wi=np.round(w*255).astype(int);wi[:,0]+=255-wi.sum(1)
    P.append({**info,'i':[sum(len(x)*3 for x in F),len(f)*3],'v':[off,len(v)]});ID.append(np.full(len(v),len(P)-1));V.append(v);F.append(f);off+=len(v);Fi.append(fib);SK.append(o);SW.append(wi);TE.append(ten)
def rigid(g,v):
    W=np.zeros((len(v),len(SEG)))
    if g=='spine':W[:,:5]=spinew(np.full(len(v),v[:,1].mean()))
    else:W[:,SI[g]]=1
    return W
# ---- Knochen: benannt, an den Gelenken feiner, Knorpelflächen als Wert je Ecke
NAM=[(r'femur','Oberschenkelknochen'),(r'tibia$','Schienbein'),(r'fibula$','Wadenbein'),(r'patella','Kniescheibe'),(r'talus','Sprungbein'),(r'calcaneus','Fersenbein'),(r'navicular bone|cuboid|cuneiform','Fußwurzelknochen'),(r'metatarsal|sesamoid bone of (left|right) foot','Mittelfußknochen'),(r'phalanx.*toe','Zehenknochen'),(r'humerus','Oberarmknochen'),(r'radius','Speiche'),(r'ulna','Elle'),(r'scapula','Schulterblatt'),(r'clavicle','Schlüsselbein'),(r'metacarpal','Mittelhandknochen'),(r'phalanx','Fingerknochen'),(r'scaphoid|lunate|triquetral|pisiform|trapezi|capitate|hamate','Handwurzelknochen'),(r'hip bone','Hüftbein'),(r'sacrum|coccy','Kreuzbein'),(r'disk','Bandscheiben'),(r'vertebra|atlas$|axis$','Wirbel'),(r'costal cart','Rippenknorpel'),(r'\brib','Rippen'),(r'sternum|manub|xiph','Brustbein')]
FEIN={'femur':1,'tibia':1,'fibula':1,'patella':1,'humerus':1,'radius':1,'ulna':1};GR={'scapula':3000,'hip bone':3796,'clavicle':620}
BT=lambda n:(80 if 'tooth' in n else 900 if re.search('frontal|occipital|parietal|temporal|maxilla|mandible|sacrum',n) else 420 if re.search('sphenoid|ethmoid|zygo|sternum|manub',n) else 420 if re.search('vertebra|atlas|axis',n) and 'disk' not in n else 260 if re.search(r'\brib',n) else 200 if 'disk' in n else 130 if 'cartilage' in n else 99999)
hi={}
for n,g,v,f in bones:
    b=re.sub(r'\b(left|right) ','',n,flags=re.I).lower().strip();S='D' if v[:,0].mean()<0 else 'G'
    if b in FEIN:v,f=G_.loop(v,f,FEIN[b])
    elif b=='hip bone':v,f=G_.loop(v,f,1);v,f=simp(v,f,GR[b])
    elif b in GR:v,f=simp(v,f,GR[b])
    hi[(b,S,n)]=(g,v,f)
KM={};TL=[]
for S in 'DG':
    B={b:G_.Kn(v,f) for (b,s_,n),(g,v,f) in hi.items() if s_==S and b in('femur','tibia','fibula','patella','talus','calcaneus','hip bone','humerus','scapula','clavicle','ulna','radius')}
    find=lambda t:[G_.Kn(v,f) for (b,s_,n),(g,v,f) in hi.items() if s_==S and t in b][0]
    B['navicular']=find('navicular');B['mt']=[find(i+' metatarsal') for i in('first','second','third','fourth','fifth')]
    t,kn=G_.bau(S,B,J,SI);KM.update({(b,S):w for b,w in kn.items()});TL+=[(S,)+x for x in t]
grp={}
for (b,S,n),(g,v,f) in hi.items():
    if re.search('interosseous membrane|vomer|palatine|gingiva|tendon|raphe|conus',n,re.I):continue
    if (b,S) not in KM:v,f=simp(v,f,min(BT(n.lower()),max(170,int(len(f)*.55)) if g[:4] in('foot','hand','zehD','zehG') else 99999))
    te=KM[(b,S)] if (b,S) in KM else np.zeros(len(v))
    if g[:4] in('foot','hand','zehD','zehG') and (b,S) not in KM:
        o=cKDTree(np.vstack([q[1] for k,q in hi.items() if k[2]!=n and q[0][:4] in('foot','hand','zehD','zehG') and (k[1]==S)]));te=np.clip(1-(o.query(v)[0]-.0016)/.0012,0,1)
    if te.any():
        e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);k=np.bincount(e.ravel(),minlength=len(v));q=np.zeros(len(v))
        for _ in range(2):q[:]=0;np.add.at(q,e[:,0],te[e[:,1]]);np.add.at(q,e[:,1],te[e[:,0]]);te=.5*te+.5*q/np.maximum(k,1)
    nm=next((d for m_,d in NAM if re.search(m_,b)),'Schädel');paar=S if g[-1] in 'DG' or nm=='Hüftbein' else ''
    grp.setdefault((nm,paar),[]).append((g,v,f,te))
for (nm,paar),l in grp.items():
    vs=[];ff=[];o=0;W=[];te=[]
    for g,v,f,t in l:vs.append(v);ff.append(f+o);o+=len(v);W.append(rigid(g,v));te.append(t)
    v=np.vstack(vs);emit({'n':nm,'g':'','k':'B','s':paar},v,np.vstack(ff),np.vstack(W),v*.6,np.concatenate(te))
for S,nm,gel,art,v,f,W,fi,zg in TL:emit({'n':nm,'g':'','k':S,'j':gel,'a':art,**({'z':zg} if zg else {})},v,f,W,fi*(.6 if art=='K' else 1.),np.zeros(len(v)))
for p in A['parts']:
    m_=re.search(r'(interosseous membrane of (?:left|right) (leg|forearm)|long plantar ligament|flexor retinaculum of (?:left|right) wrist)$',p['name'],re.I)
    if m_:
        v,f=load(p);S='D' if v[:,0].mean()<0 else 'G';v,f=simp(v,f,500);n=p['name'].lower();nm,gel,g=('Zwischenknochenhaut (Unterschenkel)','fuss','shank') if 'leg' in n else ('Zwischenknochenhaut (Unterarm)','ellenbogen','farm') if 'forearm' in n else ('Langes Sohlenband','fuss','foot') if 'plantar' in n else ('Beugesehnenband (Handgelenk)','hand','hand')
        W=np.zeros((len(v),len(SEG)));W[:,SI[g+S]]=1;emit({'n':nm,'g':'','k':S,'j':gel,'a':'L'},v,f,W,v*[.6,.06,.6],np.zeros(len(v)))
for m,s,v,f in mus:
    v,f=simp(v,f,int(m[4]));segs=m[3].split();W=np.zeros((len(v),len(SEG)))
    if segs==['T']:W[:,:5]=spinew(v[:,1])
    else:
        ds=np.stack([tree[g if g=='T' else g+s].query(v)[0] for g in segs],1) if len(segs)>1 else np.ones((len(v),1))
        w=1/(ds+.005)**2.2;w/=w.sum(1,keepdims=True)
        e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);n=len(v);a=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();dg=np.maximum(np.asarray(a.sum(1)).ravel(),1)
        for _ in range(8):w=.4*w+.6*(a@w)/dg[:,None]
        for j,g in enumerate(segs):
            if g=='T':W[:,:5]+=spinew(v[:,1])*w[:,[j]]
            else:W[:,SI[g+s]]+=w[:,j]
    if m[0]=='latissimus*':q=np.clip((LS-.74)/.26,0,1);q=q*q*(3-2*q);W[:]=0;W[:,:5]=spinew(v[:,1])*(1-q)[:,None];W[:,SI['uarm'+s]]=q
    c=v.mean(0);u,_,vt=np.linalg.svd(v-c,full_matrices=False);ax=vt[0];l=(v-c)@ax;l0,l1=l.min(),l.max();q=(l-l0)/(l1-l0);ten=np.zeros(len(v))
    if m[5]=='f':
        if len(segs)>1:
            g=segs[-1];d=tree[g if g=='T' else g+s].query(v)[0];wt=1/(d+.004)**3
            if m[1]=='trap':I=J['uarm'+s]+[0,.035,-.03]
            elif m[1]=='lat':I=J['uarm'+s]+[0,-.04,0]
            elif m[1]=='ilio':I=J['thigh'+s]+[0,-.06,0]
            else:
                far=np.array([np.linalg.norm(v-J[segs[0]+s if segs[0]!='T' else 'pelvis'],axis=1)]).ravel();hw=W[:,SI[g+s]];I=v[hw>=np.quantile(hw,.93)].mean(0)
        dd=v-I;r=np.linalg.norm(dd,axis=1,keepdims=True);R=np.median(r);fib=dd/np.maximum(r,1e-4)*R+I+dd*.03;ten=np.clip(1-r.ravel()/(R*.33),0,1)
    elif m[5]=='o':
        a_=np.array([0,-.72,.69]);fib=v-np.outer(v@a_,a_)*.96;ten=np.clip((v[:,2]-.055)/.03,0,1)*(np.abs(v[:,0])<.09)
    else:
        fib=v-np.outer((v-c)@ax,ax)*.98;ten=np.clip(np.maximum(1-q/.1,1-(1-q)/.1),0,1) if m[5]=='a' and (l1-l0)>.12 and m[1] not in('serr','ere','trap') else ten
        if m[5]=='t':ten=np.ones(len(v))
        if m[0]=='rectus abdominis*':ten=sum(np.exp(-((v[:,1]-c_)/.005)**2) for c_ in(1.078,1.138,1.198))
    g=m[1].lstrip('=');emit({'n':m[2],'g':g if m[1][:1]!='=' else '','k':s},v,f,W,fib,np.clip(ten,0,1))
# ---- Haut: Kleidung wird im Shader gefärbt, jede Stelle kennt den Muskel darunter
def haut(name,ziel,label):
    p=[p for p in A['parts'] if p['name']==name][0];v,f=load(p)
    if name=='Skin':
        # Die Haut ist doppelwandig: nur die äußere Schicht behalten (das Gewebe liegt hinter ihr, nicht vor ihr)
        gew=np.vstack([q[2] for q in bones]+[q[2] for q in mus]);n=len(v);fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);nv=np.zeros_like(v)
        for q in range(3):np.add.at(nv,f[:,q],fn)
        nv/=np.maximum(np.linalg.norm(nv,axis=1,keepdims=True),1e-12);d,q=cKDTree(gew).query(v,k=6);r=gew[q]-v[:,None,:];s_=((r*nv[:,None,:]).sum(2)/np.maximum(d,1e-5)).mean(1)
        e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);a=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();dg=np.maximum(np.asarray(a.sum(1)).ravel(),1)
        for _ in range(12):s_=.5*s_+.5*(a@s_)/dg
        f=f[s_[f].mean(1)<0];nc,lb=connected_components(coo_matrix((np.ones(len(f)*3),(f.ravel(),np.roll(f,1,1).ravel())),(n,n)));gr=np.bincount(lb[f[:,0]]).argmax();f=f[lb[f[:,0]]==gr]
        # Löcher schließen, außer an den Augen
        kn={}
        for t in f:
            for x,y in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])):kn[(x,y)]=1
        rd={y:x for (x,y) in kn if (y,x) not in kn};neu=[]
        while rd:
            s0=next(iter(rd));l=[s0];q=rd.pop(s0)
            while q!=s0 and q in rd:l.append(q);q=rd.pop(q)
            if v[l].mean(0)[1]<1.45:
                v=np.vstack([v,v[l].mean(0)]);c=len(v)-1;neu+=[[l[i],l[(i+1)%len(l)],c] for i in range(len(l))]
        if neu:f=np.vstack([f,neu])
        u,r=np.unique(f,return_inverse=True);v,f=v[u],r.reshape(-1,3);print('Außenhaut',len(v),len(f))
    v,f=simp(v,f,ziel);v=v.copy()
    if name=='Skin':
        # Achseln: Netz verfeinern und die enge Falte glätten, damit sie sich beim Heben des Arms sauber öffnet
        AC=[J['uarmD']-[-.020,.085,0],J['uarmG']-[.020,.085,0]];nah=lambda q:np.minimum(np.linalg.norm(q-AC[0],axis=1),np.linalg.norm(q-AC[1],axis=1))
        for lim_ in(.011,.007):
            nv_=[];mid={};al=nah(v)<.115;nf=[]
            def mm(x,y):
                k=(min(x,y),max(x,y))
                if k not in mid:
                    mid[k]=-1
                    if al[x] and al[y] and np.linalg.norm(v[x]-v[y])>lim_:mid[k]=len(v)+len(nv_);nv_.append((v[x]+v[y])/2)
                return mid[k]
            for t in f:
                m_=[mm(t[0],t[1]),mm(t[1],t[2]),mm(t[2],t[0])];k=[q for q in range(3) if m_[q]>=0]
                if not k:nf.append(list(t))
                elif len(k)==3:nf+=[[t[0],m_[0],m_[2]],[m_[0],t[1],m_[1]],[m_[2],m_[1],t[2]],m_]
                elif len(k)==1:q=k[0];x,y,z_=t[q],t[(q+1)%3],t[(q+2)%3];nf+=[[x,m_[q],z_],[m_[q],y,z_]]
                else:
                    q=[i for i in range(3) if i not in k][0];x,y,z_=t[q],t[(q+1)%3],t[(q+2)%3];p1,p2=m_[(q+1)%3],m_[(q+2)%3];nf+=[[p1,z_,p2],[x,y,p1],[x,p1,p2]]
            if nv_:v=np.vstack([v,nv_])
            f=np.array(nf)
        n=len(v);e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);a=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();dg=np.maximum(np.asarray(a.sum(1)).ravel(),1);k=.6*np.exp(-(nah(v)/.045)**2)[:,None]
        for _ in range(45):v=v*(1-k)+k*(a@v)/dg[:,None]
        print('Haut verfeinert',len(v),len(f))
    e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);n=len(v);a=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();dg=np.maximum(np.asarray(a.sum(1)).ravel(),1)
    if name=='Skin':
        x,y,z=v.T;zone=(np.abs(x)<.085)&(y>.70)&(y<.945)&(z>-.01)
        lim=np.interp(y,[.70,.78,.83,.88,.945],[.045,.050,.066,.080,.094])-np.clip(np.abs(x)-.03,0,1)*.12
        m=zone&(z>lim);v[m,2]=lim[m];m=(np.abs(v[:,0])<.034)&(v[:,1]<.808)&(v[:,1]>.70)&(v[:,2]>-.035)&(v[:,2]<.075);v[m,1]=.808
        for _ in range(25):
            g=(a@v)/dg[:,None];v[zone]=.4*v[zone]+.6*g[zone]
    fib=v*.6
    mi=[i for i,q in enumerate(P) if q['g']];tv=np.vstack([V[i] for i in mi]);ti=np.concatenate([np.full(len(V[i]),i) for i in mi])
    if name!='Skin':
        W=np.zeros((n,len(SEG)));W[:,SI['head']]=1;d,q=cKDTree(tv).query(v,k=5);best=ti[q[:,0]];d0=d[:,0]
    else:
        # Kotangens-Laplace: glättet über eine feste Strecke auf der Haut, unabhängig von der Netzfeinheit
        r_=[];c_=[];w_=[];mass=np.zeros(n)
        for q in range(3):
            i,j,k=f[:,q],f[:,(q+1)%3],f[:,(q+2)%3];A_,B_=v[j]-v[i],v[k]-v[i];cr=np.maximum(np.linalg.norm(np.cross(A_,B_),axis=1),1e-10);ct=np.clip((A_*B_).sum(1)/cr,.05,4)*.5
            r_+=[j,k];c_+=[k,j];w_+=[ct,ct];np.add.at(mass,i,cr/6)
        Lw=coo_matrix((np.concatenate(w_),(np.concatenate(r_),np.concatenate(c_))),(n,n)).tocsr();L_=diags(np.asarray(Lw.sum(1)).ravel())-Lw
        def glatt(X,s,mal=2):
            lu=splu((diags(mass/np.broadcast_to(s,(n,))**2)+L_).tocsc())
            for _ in range(mal):X=lu.solve((mass/np.broadcast_to(s,(n,))**2)[:,None]*X)
            return X
        # Außennormale: Gewebe zählt nur, wenn es unter der Haut liegt, nicht davor
        fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);nv=np.zeros_like(v)
        for q in range(3):np.add.at(nv,f[:,q],fn)
        nv=glatt(nv,.008,1);nv/=np.maximum(np.linalg.norm(nv,axis=1,keepdims=True),1e-9)
        vor=lambda pt,dst:.30*np.maximum(0,((pt-(v if pt.ndim==2 else v[:,None,:]))*(nv if pt.ndim==2 else nv[:,None,:])).sum(-1)/np.maximum(dst,1e-4)+.15)
        names=list(tree);dd=np.stack([tree[k].query(v)[0] for k in names],1);near=np.array(names)[dd.argmin(1)]
        # Körperteil je Stelle, verstreute Inseln werden dem Nachbarn zugeschlagen
        teil=np.array([3+(k[-1]=='G') if k[:5] in('thigh','shank') or k[:4]=='foot' or k[:3] in('pat','zeh') else 0 for k in near])
        # Arm: nah an der Armachse und die Haut zeigt von ihr weg (die Rumpfseite gegenüber zeigt zu ihr hin)
        for q,k in enumerate('DG'):
            sg=-1 if k=='D' else 1;hs=J['hand'+k]+(J['hand'+k]-J['farm'+k])*.9;best_=np.full(n,9.);co=np.zeros(n);th=np.zeros(n)
            for no,(A0,B0) in enumerate(((J['uarm'+k],J['farm'+k]),(J['farm'+k],J['hand'+k]),(J['hand'+k],hs))):
                u=B0-A0;t=np.clip(((v-A0)@u)/(u@u),0,1);r=v-A0-t[:,None]*u;l=np.linalg.norm(r,axis=1);m=l<best_;best_[m]=l[m];co[m]=((r*nv).sum(1)/np.maximum(l,1e-6))[m];th[m]=(no+t)[m]
            arm_=(sg*v[:,0]>.12)&(((best_<.10)&(co>.05)&(th>.18))|((th<=.18)&(sg*v[:,0]>.185)&(v[:,1]>1.30))|((th>1.6)&(best_<.12)))
            print('Arm',k,arm_.sum(),'Normale Unterarm',np.median(co[(th>1.2)&(th<1.8)&(best_<.07)]).round(2));teil[arm_]=1+q
        for _ in range(3):
            for c in(1,2):
                m=np.where(teil==c)[0];nc,lb=connected_components(a[m][:,m]);gr=np.bincount(lb).argmax();print('Inseln',c,nc,(lb!=gr).sum());teil[m[lb!=gr]]=0
                # Löcher im Arm schließen
                m=np.where(teil!=c)[0];nc,lb=connected_components(a[m][:,m]);gr=np.bincount(lb).argmax();bad=m[lb!=gr]
                if len(bad)<n*.1:teil[bad]=c
        G=glatt(np.eye(5)[teil],.018)
        # Gewichte vom Gewebe direkt unter der Haut übernehmen, aber nie vom falschen Körperteil
        av=np.vstack(V);aw=np.zeros((len(av),len(SEG)));o_=np.vstack(SK);x_=np.vstack(SW)/255.
        for q in range(4):np.add.at(aw,(np.arange(len(av)),o_[:,q]),x_[:,q])
        for g in('thigh','uarm'):
            for k in 'DG':aw[:,SI[g+k]]+=aw[:,SI[g+'U'+k]];aw[:,SI[g+'U'+k]]=0
        for k in 'DG':aw[:,SI['farm'+k]]+=aw[:,SI['elle'+k]]+aw[:,SI['spei'+k]];aw[:,SI['elle'+k]]=0;aw[:,SI['spei'+k]]=0
        grp_=lambda w:np.stack([w[:,:5].sum(1)+w[:,SI['scapD']]+w[:,SI['scapG']]]+[w[:,[SI[g+k] for g in l]].sum(1) for l,k in((('uarm','farm','hand'),'D'),(('uarm','farm','hand'),'G'),(('thigh','shank','foot','zeh','pat'),'D'),(('thigh','shank','foot','zeh','pat'),'G'))],1)
        d,q=cKDTree(av).query(v,k=60);tg=grp_(aw);e_=d+.4*vor(av[q],d)*np.clip(d/.015,0,1)+.25*np.maximum(0,np.abs(tg[q]-G[:,None,:]).max(2)-.30);o=np.argsort(e_,1)[:,:10];e_=np.take_along_axis(e_,o,1);q=np.take_along_axis(q,o,1);g_=1/(e_+.004)**2;g_/=g_.sum(1,keepdims=True)
        W=(aw[q]*g_[:,:,None]).sum(1)
        ab=lambda c:np.minimum(np.linalg.norm(v-J[c+'D'],axis=1),np.linalg.norm(v-J[c+'G'],axis=1))
        s=.011+.017*np.exp(-(ab('thigh')/.13)**2)+.022*np.exp(-(np.minimum(ab('uarm'),np.minimum(np.linalg.norm(v-J['uarmD']-[.012,-.085,0],axis=1),np.linalg.norm(v-J['uarmG']-[-.012,-.085,0],axis=1)))/.085)**2)+.006*np.exp(-(ab('shank')/.08)**2);W=np.maximum(glatt(W,s),0);W/=W.sum(1,keepdims=True)
        # Muskel unter der Haut, ebenfalls nur vom selben Körperteil
        tw=np.vstack([np.vstack(V[i:i+1]) for i in mi]);mw=np.vstack([aw[P[i]['v'][0]:P[i]['v'][0]+P[i]['v'][1]] for i in mi]);d,q=cKDTree(tv).query(v,k=30);e_=d+.25*np.maximum(0,np.abs(grp_(mw)[q]-G[:,None,:]).max(2)-.35);o=e_.argmin(1);best=ti[q[np.arange(n),o]];d0=d[np.arange(n),o]
        # Armanteil für den Ärmelausschnitt, die Kleidung zeichnet der Shader
        wa=glatt((np.eye(5)[teil])[:,1:3].sum(1,keepdims=True),.034)[:,0]
        fib=np.stack([wa,wa*0,wa*0],1)
    emit({'n':label,'g':'','k':'H'},v,f,W,fib,np.clip(1-(d0-.012)/.03,0,1));MP.append((len(P)-1,best))
haut('Skin',36000,'Haut');haut('Hair of head',2600,'Haare');haut('Eyebrow',700,'Haare');haut('Lip',300,'Lippen')
vs=[];fs_=[];fi=[];o=0
for S in('Left','Right'):
    ir=load([p for p in A['parts'] if p['name']==S+' iris'][0])[0].mean(0)
    for nm in(' sclera',' cornea'):
        v,f=load([p for p in A['parts'] if p['name']==S+nm][0]);v,f=simp(v,f,420 if nm==' sclera' else 260);r=np.linalg.norm((v-ir)[:,:2],axis=1);vs.append(v);fs_.append(f+o);o+=len(v);fi.append(np.stack([np.where(v[:,2]>ir[2]-.004,r,.05),r*0,r*0],1))
v=np.vstack(vs);W=np.zeros((len(v),len(SEG)));W[:,SI['head']]=1;emit({'n':'Augen','g':'','k':'H'},v,np.vstack(fs_),W,np.vstack(fi),np.zeros(len(v)))
mp=np.concatenate(ID).astype(int)
for i,b_ in MP:mp[P[i]['v'][0]:P[i]['v'][0]+P[i]['v'][1]]=b_
V=np.vstack(V);F=np.vstack(F);Fi=np.vstack(Fi);assert max(p['v'][1] for p in P)<65536;print('Ecken',len(V),'Dreiecke',len(F),'Teile',len(P))
# Kniescheibe: Drehwinkel und Abstand je Kniebeugung, die Kniescheibensehne behält ihre Länge
fe=[q for k,q in hi.items() if k[0]=='femur' and k[1]=='D'][0];pa=[q for k,q in hi.items() if k[0]=='patella' and k[1]=='D'][0];ti=[q for k,q in hi.items() if k[0]=='tibia' and k[1]=='D'][0];K_=G_.Kn(fe[1],fe[2]);jk=J['shankD']
def lage(w):
    p0=G_.rx(pa[1],jk,w);a_=np.radians(w);d_=np.array([0,-np.sin(a_),np.cos(a_)]);lo,hi_=-.03,.03
    for _ in range(14):
        m_=(lo+hi_)/2;lo,hi_=(lo,m_) if K_.tief(p0+d_*m_)[0].min()>.0012 else (m_,hi_)
    return hi_,d_
top=ti[1][:,1].max();q=ti[1][(ti[1][:,1]<top-.022)&(ti[1][:,1]>top-.060)];tt=q[np.argmax(q[:,2])][None];pu=pa[1][pa[1][:,1]<pa[1][:,1].min()+.006].mean(0)[None];o0=lage(0)[0]
T_=[];
for w in range(0,111,5):o,d_=lage(w);T_.append((w,o-o0,G_.rx(pu,jk,w)[0]+d_*(o-o0)))
l0=np.linalg.norm(T_[0][2]-tt[0]);pt_=[];ws=np.array([t[0] for t in T_],float);fw=np.linspace(0,110,221)
for th in range(0,161,20):
    z=G_.rx(tt,jk,th)[0];ln=np.array([np.linalg.norm(t[2]-z) for t in T_]);y=np.interp(fw,ws,ln)-l0;i=np.argmin(np.abs(y)+(0 if not pt_ else ((fw<pt_[-1][0])|(fw>pt_[-1][0]+(26 if len(pt_)==1 else 15)))*1.));pt_.append([round(float(fw[i]),1),round(float(np.interp(fw[i],ws,[t[1] for t in T_])),4)])
print('Kniescheibe',pt_)
b=lambda a:base64.b64encode(a.tobytes()).decode();S=2.0/32767;Sf=4.0/32767
out={'quelle':'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International','anpassungen':'Auswahl, vereinfachte Geometrie, Bewegungsgewichte; M. latissimus dorsi und M. rectus abdominis, Bänder, Menisken, Gelenklippen und Knorpelflächen nachmodelliert','seg':SEG,'pat':pt_,'joints':{**{k:np.round(v,4).tolist() for k,v in J.items()},**{g+k:np.round(J['farm'+k],4).tolist() for g in('elle','spei') for k in 'DG'},**{g+'U'+k:np.round(J[g+k],4).tolist() for g in('thigh','uarm') for k in 'DG'}},'parts':P,'ps':S,'fs':Sf,
'pos':b(np.round(V/S).astype('<i2')),'fib':b(np.clip(np.round(Fi/Sf),-32767,32767).astype('<i2')),'si':b(np.vstack(SK).astype('u1')),'sw':b(np.vstack(SW).astype('u1')),'ten':b(np.round(np.concatenate(TE)*255).astype('u1')),'idx':b(F.astype('<u2')),'mp':b(mp[P[-5]['v'][0]:].astype('<u2'))}
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False)
