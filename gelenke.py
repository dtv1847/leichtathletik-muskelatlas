# Gelenkteile: Knorpelflächen, Menisken, Gelenklippen und Bänder.
# Der Datensatz enthält sie nicht, sie werden an Merkmalen der Knochen nachmodelliert.
import numpy as np
from scipy.spatial import cKDTree
u=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-12)
def normalen(v,f):
    n=np.zeros_like(v);k=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]])
    for q in range(3):np.add.at(n,f[:,q],k)
    return u(n)
def loop(v,f,mal=1):
    """Loop-Unterteilung: verdichtet und rundet grobe Knochennetze"""
    for _ in range(mal):
        n=len(v);e=np.sort(np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),1);op=np.concatenate([f[:,2],f[:,0],f[:,1]]);eu,ei,ec=np.unique(e,axis=0,return_inverse=True,return_counts=True);ei=ei.ravel()
        so=np.zeros((len(eu),3));np.add.at(so,ei,v[op]);m=(v[eu[:,0]]+v[eu[:,1]])
        neu=np.where((ec==2)[:,None],m*.375+so*.125,m*.5)
        nb=np.zeros((n,3));k=np.zeros(n);np.add.at(nb,eu[:,0],v[eu[:,1]]);np.add.at(nb,eu[:,1],v[eu[:,0]]);np.add.at(k,eu[:,0],1);np.add.at(k,eu[:,1],1)
        b=np.where(k==3,3/16,3/(8*np.maximum(k,1)));v2=v*(1-k*b)[:,None]+nb*b[:,None]
        rand=np.unique(eu[ec!=2]);v2[rand]=v[rand];a,b_,c=n+ei[:len(f)],n+ei[len(f):2*len(f)],n+ei[2*len(f):]
        f=np.vstack([np.c_[f[:,0],a,c],np.c_[a,f[:,1],b_],np.c_[c,b_,f[:,2]],np.c_[a,b_,c]]);v=np.vstack([v2,neu])
    return v,f
def kugel(q):
    r=np.linalg.lstsq(np.c_[2*q,np.ones(len(q))],(q**2).sum(1),rcond=None)[0];return r[:3],np.sqrt(r[3]+r[:3]@r[:3])
def rx(p,c,a):
    a=np.radians(a);q=p-c;return np.c_[q[:,0],q[:,1]*np.cos(a)-q[:,2]*np.sin(a),q[:,1]*np.sin(a)+q[:,2]*np.cos(a)]+c
def schale(top,base):
    a,b=top.shape[:2];n=a*b;v=np.vstack([top.reshape(-1,3),base.reshape(-1,3)]);f=[];q=lambda i,j,o=0:i*b+j+o
    for i in range(a-1):
        for j in range(b-1):f+=[[q(i,j),q(i+1,j),q(i,j+1)],[q(i+1,j),q(i+1,j+1),q(i,j+1)],[q(i,j,n),q(i,j+1,n),q(i+1,j,n)],[q(i+1,j,n),q(i,j+1,n),q(i+1,j+1,n)]]
    e=[(i,0) for i in range(a)]+[(a-1,j) for j in range(1,b)]+[(i,b-1) for i in range(a-2,-1,-1)]+[(0,j) for j in range(b-2,0,-1)]
    for x,y in zip(e,e[1:]+e[:1]):f+=[[q(*x),q(*x,n),q(*y)],[q(*y),q(*x,n),q(*y,n)]]
    return v,np.array(f)
class Kn:
    def __init__(s,v,f):s.v=v;s.f=f;s.n=normalen(v,f);s.t=cKDTree(v)
    def ab(s,p):d,i=s.t.query(p);return d
    def tief(s,p):
        """Abstand vor der Oberfläche, negativ im Knochen"""
        d,i=s.t.query(p,k=4);return ((p[:,None]-s.v[i])*s.n[i]).sum(2).mean(1),d[:,0]
def band(pts,b,d,aus,kn=(),n=13,m=6,luft=.0004):
    """Band entlang der Punkte: Breite b, Dicke d, aus(p) zeigt vom Gelenk weg, kn sind Knochen, über die es läuft"""
    P=np.array(pts,float);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];L/=L[-1];t=np.linspace(0,1,n)
    from scipy.interpolate import PchipInterpolator
    C=PchipInterpolator(L,P,axis=0)(t) if len(P)>2 else P[0]+(P[1]-P[0])*t[:,None]
    T=u(np.gradient(C,axis=0));N=np.array([aus(c) for c in C]);N=u(N-T*(N*T).sum(1,keepdims=True));W=np.cross(T,N);B=np.interp(t,[0,.12,.5,.88,1],np.array([1.25,1.05,.9,1.05,1.25])*b) if np.isscalar(b) else np.interp(t,np.linspace(0,1,len(b)),b)
    s=np.linspace(-1,1,m);G=C[:,None]+W[:,None]*(s[None,:,None]*B[:,None,None]/2);NN=np.repeat(N[:,None],m,1).reshape(-1,3);H=np.zeros(n*m);g=G.reshape(-1,3)
    for _ in range(5):
        for k in kn:
            q=g+NN*H[:,None];z,dd=k.tief(q);nah=dd<.012;H+=np.where(nah,np.maximum(0,luft-z),0)
    H=H.reshape(n,m)
    for _ in range(3):H=np.maximum(H,(np.pad(H,1,'edge')[:-2,1:-1]+np.pad(H,1,'edge')[2:,1:-1]+np.pad(H,1,'edge')[1:-1,:-2]+np.pad(H,1,'edge')[1:-1,2:])/4)
    dk=d*np.sqrt(np.clip(1-s**2*.92,.05,1))[None,:]*np.interp(t,[0,.1,.9,1],[.5,1,1,.5])[:,None]
    base=G+N[:,None]*(H-.0006)[...,None];top=G+N[:,None]*(H+dk)[...,None];v,f=schale(top,base);q=np.tile(np.repeat(t,m),2);fib=np.tile((np.repeat(s[None],n,0).reshape(-1)*b if np.isscalar(b) else (s[None]*B[:,None]).reshape(-1)),2)
    return v,f,(q,P[0],P[-1]),np.stack([fib,np.r_[np.zeros(n*m),np.ones(n*m)]*.002,q*.004],1)
def lippe(C,r,k,dick=.0028,n=44,m=8,zu=.010):
    """Gelenklippe: Ring auf dem Pfannenrand, C und r der Gelenkkugel"""
    e=k.v-C;l=np.linalg.norm(e,axis=1);e=e/l[:,None];nah=(l>r-.001)&(l<r+.007)&((k.n*e).sum(1)<-.5);a=-u(e[nah].mean(0));x=u(np.cross(a,[0,1,0.])) ;y=np.cross(a,x)
    q=(l>r-.001)&(l<r+zu);w=np.arctan2(e@y,e@x);pol=np.arccos(np.clip(-(e@a),-1,1));A=np.linspace(-np.pi,np.pi,n,endpoint=False);R=np.full(n,np.nan)
    for i,z in enumerate(A):
        g=q&(np.abs((w-z+np.pi)%(2*np.pi)-np.pi)<.16)&(pol<1.9)
        if g.any():R[i]=np.quantile(pol[g],.96)
    ok=~np.isnan(R);R=np.interp(A,A[ok],R[ok],period=2*np.pi)
    for _ in range(6):R=(np.roll(R,1)+2*R+np.roll(R,-1))/4
    R=np.clip(R,.5,1.75);D_=np.stack([-a*np.cos(p)+(x*np.cos(z)+y*np.sin(z))*np.sin(p) for z,p in zip(A,R)]);Z=C+D_*(r+dick*1.0);v=[];f=[]
    T=u(np.roll(Z,-1,0)-np.roll(Z,1,0));B=np.cross(T,D_)
    for i in range(n):
        for j in range(m):
            z=2*np.pi*j/m;v.append(Z[i]+D_[i]*np.cos(z)*dick+B[i]*np.sin(z)*dick*1.5)
            i2=(i+1)%n;j2=(j+1)%m;f+=[[i*m+j,i2*m+j,i*m+j2],[i2*m+j,i2*m+j2,i*m+j2]]
    return np.array(v),np.array(f),a
def bau(S,B,J,seg):
    """Alle Gelenkteile einer Seite. B: Knochen als Kn, S 'D' oder 'G'. Ergebnis: Name, Gelenk, Art, v, f, Gewichte, Faser"""
    s=-1 if S=='D' else 1;aus=[];X=np.array([s,0,0.]);Y=np.array([0,1,0.]);Z=np.array([0,0,1.])
    def w(q,a,b,lo=.12,hi=.88):
        W=np.zeros((len(q),len(seg)));t=np.clip((q-lo)/(hi-lo),0,1);t=t*t*(3-2*t);W[:,seg[a]]+=1-t;W[:,seg[b]]+=t;return W
    def lig(name,gel,teile,a,b):
        # z: je Strang Eckenzahl, Knochen am Anfang und Ende, beide Ansätze. Damit bleibt das Band zwischen bewegten Knochen gerade
        vs=[];fs=[];ws=[];fi=[];o=0;zg=[]
        for v,f,(q,p0,p1),g in teile:
            vs.append(v);fs.append(f+o);o+=len(v);ws.append(w(q,a,b));fi.append(g)
            if a!=b:zg.append([len(v),seg[a],seg[b]]+np.round(np.r_[p0,p1],4).tolist())
        aus.append((name,gel,'L',np.vstack(vs),np.vstack(fs),np.vstack(ws),np.vstack(fi),zg))
    fe,ti,fi_,pa,ta,ca=B['femur'],B['tibia'],B['fibula'],B['patella'],B['talus'],B['calcaneus'];K=J['shank'+S]
    # ---- Knie
    top=ti.v[:,1].max();q=ti.v[(ti.v[:,1]>top-.012)];xm=(q[:,0].min()+q[:,0].max())/2;zm=(q[:,2].min()+q[:,2].max())/2;fu=fe.v[:,1].min();lat=lambda v:(v[:,0]-xm)*s
    rad=lambda c:(lambda p:np.array([p[0]-c[0],0,p[2]-c[2]]))
    m=(fe.v[:,1]<fu+.045);le=fe.v[m][np.argmax(lat(fe.v[m]))];me=fe.v[m][np.argmin(lat(fe.v[m]))]
    fk=fi_.v[np.argmax(fi_.v[:,1])];q=ti.v[(ti.v[:,1]>top-.075)&(ti.v[:,1]<top-.052)];ims=q[np.argmin(lat(q)+(-.0)*q[:,2])]
    mitte=np.array([xm,K[1],K[2]])
    lig('Innenband (Knie)','knie',[band([me+[0,.004,-.002],[me[0]-s*.003,top-.004,me[2]+.004],ims+[0,0,.006]],.012,.0022,rad(mitte),(fe,ti))],'thigh'+S,'shank'+S)
    lig('Außenband (Knie)','knie',[band([le+[s*.0015,.004,-.002],(le+fk)/2+[s*.0055,0,0],fk+[s*.003,-.004,.003]],.0055,.0036,rad(mitte),(fe,ti,fi_),m=5)],'thigh'+S,'shank'+S)
    q=ti.v[(ti.v[:,1]<top-.022)&(ti.v[:,1]>top-.060)];tt=q[np.argmax(q[:,2])];pu=pa.v[pa.v[:,1]<pa.v[:,1].min()+.006].mean(0)
    vo=lambda p:np.array([0,.15,1.])
    lig('Kniescheibensehne','knie',[band([pu+[0,.004,.004],tt+[0,.001,.0005]],[.024,.022,.021,.019],.0042,vo,(ti,))],'pat'+S,'shank'+S)
    # Kreuzbänder: Innenwände der Rollhügel
    qf=fe.v[(np.abs(fe.v[:,1]-(fu+.017))<.007)&(fe.v[:,2]<K[2]+.004)];l_=lat(qf);wl=qf[(l_>0)][np.argmin(l_[l_>0])];wm=qf[(l_<0)][np.argmax(l_[l_<0])]
    lat0=np.array([wl[0]+s*.001,fu+.021,K[2]-.012]);med0=np.array([wm[0]-s*.001,fu+.019,K[2]+.001])
    va=np.array([xm,top-.004,zm+.013]);hi=np.array([xm,top-.010,ti.v[(ti.v[:,1]>top-.02)&(np.abs(lat(ti.v))<.012)][:,2].min()+.003])
    lig('Vorderes Kreuzband','knie',[band([lat0,va],.0095,.0045,lambda p:Z,m=6)],'thigh'+S,'shank'+S)
    lig('Hinteres Kreuzband','knie',[band([med0,hi],.0105,.005,lambda p:-Z,m=6)],'thigh'+S,'shank'+S)
    # Menisken: Keile, die den Spalt zwischen Schienbein und Oberschenkel ausfüllen
    pl=ti.v[(ti.n[:,1]>.55)&(ti.v[:,1]>top-.014)]
    hoch=lambda k,xz,ob:(lambda c:c)(None)
    def flaeche(k,xz,unten):
        m=(k.n[:,1]<-.15) if unten else (k.n[:,1]>.3);v=k.v[m&(np.abs(k.v[:,1]-top)<.03)];d,i=cKDTree(v[:,[0,2]]).query(xz,k=5);g=1/(d+.0008)**2;return (v[i,1]*g).sum(1)/g.sum(1)
    for nm,q in(('Innenmeniskus',-1),('Außenmeniskus',1)):
        h=pl[lat(pl)*q>.006];c=np.array([(h[:,0].min()+h[:,0].max())/2,(np.quantile(h[:,2],.02)+np.quantile(h[:,2],.98))/2]);na=30;nr=5;T=[];Bt=[];off=u(np.array([-(c[0]-xm),0.])) # Öffnung zur Mitte
        a0=np.arctan2(0,-(c[0]-xm));sp=np.radians(150 if q>0 else 128);A=a0+np.pi+np.linspace(-sp,sp,na)
        for z in A:
            d=np.array([np.cos(z),np.sin(z)]);r_=(h[:,[0,2]]-c);p=r_@d;quer=np.abs(r_@np.array([-d[1],d[0]]));R=np.quantile(p[quer<.007],.97)
            rr=np.linspace(R*.54,R*1.0,nr);xz=c+rr[:,None]*d;yb=flaeche(ti,xz,False);yo=flaeche(fe,xz,True);ke=np.linspace(.0006,.0072,nr);yt=np.minimum(yb+ke,np.maximum(yo-.0004,yb+.0008));yt[-1]=yb[-1]+.0062
            T.append(np.c_[xz[:,0],yt,xz[:,1]]);Bt.append(np.c_[xz[:,0],yb+.0002,xz[:,1]])
        T=np.array(T);Bt=np.array(Bt)
        for _ in range(2):T[1:-1]=.25*T[:-2]+.5*T[1:-1]+.25*T[2:];Bt[1:-1]=.25*Bt[:-2]+.5*Bt[1:-1]+.25*Bt[2:]
        v,f=schale(T,Bt);W=np.zeros((len(v),len(seg)));W[:,seg['shank'+S]]=1;aus.append((nm,'knie','K',v,f,W,v*.6,None))
    # ---- Hüfte
    hb=B['hip bone'];ftop=fe.v[fe.v[:,1]>fe.v[:,1].max()-.05];mq=np.abs(ftop[:,0]);C,r=kugel(ftop[mq<mq.min()+.030]);B['_hk']=(C,r)
    v,f,ha=lippe(C,r,hb);W=np.zeros((len(v),len(seg)));W[:,seg['pelvis']]=1;aus.append(('Gelenklippe (Hüfte)','huefte','K',v,f,W,v*.6,None))
    rk=lambda p:p-C
    q=hb.v[(hb.v[:,1]>C[1]+.018)&(hb.v[:,1]<C[1]+.050)&(np.abs(hb.v[:,0]-C[0])<.03)];ai=q[np.argmax(q[:,2])]
    q=fe.v[(np.abs(fe.v[:,1]-(C[1]-.030))<.006)];l1=q[np.argmax(q[:,2]+(q[:,0]*s)*.9)];q=fe.v[(np.abs(fe.v[:,1]-(C[1]-.062))<.006)];l2=q[np.argmax(q[:,2]-(q[:,0]*s)*.35)]
    fern=lambda p,mm:C+u(p-C)*(r+mm)
    lig('Darmbein-Schenkel-Band','huefte',[band([ai,fern((ai+l1)/2+Z*.012,.007),l1],.013,.0032,rk,(fe,hb)),band([ai,fern((ai+l2)/2+Z*.014,.007),l2],.013,.0032,rk,(fe,hb))],'pelvis','thigh'+S)
    q=hb.v[(hb.v[:,1]<C[1]+.004)&(hb.v[:,1]>C[1]-.030)&(hb.v[:,0]*s<C[0]*s-.022)&(hb.v[:,0]*s>C[0]*s-.052)];sb=q[np.argmax(q[:,2])]
    lig('Schambein-Schenkel-Band','huefte',[band([sb,fern((sb+l2)/2+Z*.010-Y*.006,.006),l2+[-s*.004,.004,-.002]],.013,.0026,rk,(fe,hb))],'pelvis','thigh'+S)
    q=hb.v[(hb.v[:,1]<C[1]-.008)&(hb.v[:,1]>C[1]-.034)&(hb.v[:,2]<C[2]-.012)];ib=q[np.argmin(np.linalg.norm(q-(C+[-s*.006,-.018,-r-.008]),axis=1))]
    q=fe.v[(np.abs(fe.v[:,1]-(C[1]+.004))<.007)&(fe.v[:,0]*s>C[0]*s+r+.006)];tr=q[np.argmin(np.abs(q[:,2]-C[2])+np.abs(q[:,0]*s-(C[0]*s+r+.012)))]
    lig('Sitzbein-Schenkel-Band','huefte',[band([ib,fern((ib+tr)/2-Z*.012,.007),tr],.016,.0028,rk,(fe,hb))],'pelvis','thigh'+S)
    # ---- Sprunggelenk und Fuß
    F=J['foot'+S];mk=ti.v[np.argmin(ti.v[:,1])];ak=fi_.v[np.argmin(fi_.v[:,1])];seit=lambda p:np.array([p[0]-F[0],0,(p[2]-F[2])*.25])
    nah=lambda k,p:k.v[k.t.query(p)[1]]
    nv=B['navicular'];d1=nah(ca,F+[-s*.026,-.022,.004]);d2=nah(ta,F+[-s*.022,-.010,-.020]);d3=nah(nv,F+[-s*.024,-.006,.030])
    lig('Innenband (Sprunggelenk)','fuss',[band([mk+[-s*.001,.005,z*.4],p],b,.0024,seit,(ti,ta,ca,nv)) for p,z,b in((d1,0,.013),(d2,-.010,.010),(d3,.010,.011))],'shank'+S,'foot'+S)
    a1=nah(ta,F+[s*.018,-.002,.020]);a2=nah(ca,F+[s*.020,-.030,-.018]);a3=nah(ta,F+[s*.010,-.006,-.028])
    lig('Vorderes Außenband (Sprunggelenk)','fuss',[band([ak+[s*.001,.007,.005],a1],.0085,.0022,seit,(fi_,ta))],'shank'+S,'foot'+S)
    lig('Mittleres Außenband (Sprunggelenk)','fuss',[band([ak+[s*.001,.003,.0],a2],.0062,.0028,seit,(fi_,ta,ca))],'shank'+S,'foot'+S)
    lig('Hinteres Außenband (Sprunggelenk)','fuss',[band([ak+[-s*.002,.006,-.005],a3],.0075,.0024,lambda p:-Z+X*.4,(fi_,ta))],'shank'+S,'foot'+S)
    y=ak[1]+.028;q=ti.v[np.abs(ti.v[:,1]-y-.006)<.006];s1=q[np.argmax(q[:,2]*.7+q[:,0]*s)];q=fi_.v[np.abs(fi_.v[:,1]-y+.005)<.006];s2=q[np.argmax(q[:,2]-q[:,0]*s*.4)];s3=q[np.argmin(q[:,2])];q=ti.v[np.abs(ti.v[:,1]-y-.006)<.006];s4=q[np.argmin(q[:,2]*.8-q[:,0]*s)]
    lig('Syndesmosebänder (Sprunggelenk)','fuss',[band([s1,s2],.008,.002,lambda p:Z+X*.3,(ti,fi_)),band([s4,s3],.008,.002,lambda p:-Z+X*.2,(ti,fi_))],'shank'+S,'shank'+S)
    un=ca.v[(ca.v[:,1]<ca.v[:,1].min()+.006)];h0=un[un[:,2]<np.quantile(un[:,2],.35)].mean(0);h0[1]=ca.v[:,1].min();tl=[]
    for i,k in enumerate(B['mt']):
        vz=k.v[k.v[:,2]>k.v[:,2].max()-.010];z=vz[np.argmin(vz[:,1])];st=h0+[(i-2)*s*.0022,0,0];mi=(st+z)/2;mi[1]=max(mi[1],(st[1]+z[1])/2+.004)
        tl.append(band([st,mi,z+[0,-.0002,.002]],[.005,.006,.008,.010],.0016,lambda p:-Y,(k,),m=4,n=10))
    lig('Plantarfaszie','fuss',tl,'foot'+S,'foot'+S)
    # ---- Schulter
    hu,sc,cl=B['humerus'],B['scapula'],B['clavicle'];ht=hu.v[hu.v[:,1]>hu.v[:,1].max()-.045];mq=np.abs(ht[:,0]);C2,r2=kugel(ht[mq<mq.min()+.026]);B['_sk']=(C2,r2)
    v,f,ga=lippe(C2,r2,sc,.0022,zu=.0075);W=np.zeros((len(v),len(seg)));W[:,seg['scap'+S]]=1;aus.append(('Gelenklippe (Schulter)','schulter','K',v,f,W,v*.6,None))
    q=sc.v[(np.linalg.norm(sc.v-C2,axis=1)<.055)&(sc.v[:,2]>C2[2])];rs=q[np.argmax(q[:,2])];q=sc.v[(sc.v[:,1]>C2[1]+r2*.7)];ac=q[np.argmax(q[:,0]*s)];q=q[(q[:,0]*s>ac[0]*s-.022)];av=q[np.argmax(q[:,2])];ob=lambda p:p-C2
    lig('Schulterdachband','schulter',[band([rs+[0,.003,-.004],av+[0,-.001,-.003]],[.017,.014,.011],.0022,ob,(sc,),m=6)],'scap'+S,'scap'+S)
    ce=cl.v[np.argmax(cl.v[:,0]*s)];cq=cl.v[(cl.v[:,0]*s>ce[0]*s-.014)];c1=cq[np.argmax(cq[:,1])];aq=sc.v[np.linalg.norm(sc.v-c1,axis=1)<.030];aq=aq[aq[:,0]*s>ce[0]*s+.001] if (aq[:,0]*s>ce[0]*s+.001).any() else aq;a1=aq[np.argmax(aq[:,1])]
    lig('Schultereckgelenk-Band','schulter',[band([c1-Y*.001,a1-Y*.001],.010,.0016,lambda p:Y,(cl,sc),n=9)],'scap'+S,'scap'+S)
    rb=sc.v[(np.linalg.norm(sc.v-rs,axis=1)<.034)];rb=rb[np.argmax(rb[:,1])];cu=lambda x:cl.v[np.argmin(np.abs(cl.v[:,0]*s-x)*3+cl.v[:,1])]
    lig('Rabenschnabel-Schlüsselbein-Bänder','schulter',[band([rb+[0,0,.002],cu(rb[0]*s+.008)],.010,.0024,lambda p:Z,(sc,cl),n=9),band([rb+[-s*.003,0,-.006],cu(rb[0]*s-.008)],.009,.0024,lambda p:-Z,(sc,cl),n=9)],'scap'+S,'scap'+S)
    ex=C2-ga*0;fr=lambda d,mm:C2+u(np.array(d,float))*(r2+mm);tl=[]
    for dy,b in((.55,.007),(0.05,.009),(-.75,.010)):
        A_=-ga*.35+Z*.75+Y*dy;p0=sc.v[np.argmin(np.linalg.norm(sc.v-(C2+u(A_)*(r2+.003)),axis=1))];z=u(ga*.55+Z*.72+Y*(dy*.9-.12));p1=hu.v[np.argmin(np.linalg.norm(hu.v-(C2+z*(r2+.002)),axis=1))];tl.append(band([p0,C2+u((p0+p1)/2-C2+Z*.006)*(r2+.004),p1],b,.0020,ob,(hu,sc)))
    lig('Vordere Kapselbänder (Schulter)','schulter',tl,'scap'+S,'uarm'+S)
    # ---- Ellenbogen
    ul,ra=B['ulna'],B['radius'];E=J['farm'+S];m=hu.v[:,1]<hu.v[:,1].min()+.035;ax=u(J['hand'+S]-E);q=hu.v[m]
    ra0=ra.v[ra.v[:,1]>ra.v[:,1].max()-.007].mean(0);qx=u(np.array([ra0[0]-ul.v[ul.v[:,1]>ra0[1]-.012][:,0].mean(),0,ra0[2]-ul.v[ul.v[:,1]>ra0[1]-.012][:,2].mean()]));qx=u(qx-ax*(qx@ax)) # Richtung zur Speiche
    x_=u(np.array([s,0,0.])-ax*(ax[0]*s));eo=q[np.argmax(q@x_)];ei=q[np.argmin(q@x_)];rr=np.linalg.norm(np.cross(ra.v[ra.v[:,1]>ra.v[:,1].max()-.012]-ra0,ax),axis=1).max();rm=ra0+ax*.006
    ko=nah(ul,ei+ax*.030+x_*.012+Z*.004);k2=nah(ul,ei+ax*.022+x_*.010-Z*.010);sl=lambda p:p-(E+ax*((p-E)@ax))
    lig('Innenband (Ellenbogen)','ellenbogen',[band([ei+x_*.002,ko],.0075,.0026,sl,(hu,ul)),band([ei+x_*.002-Z*.002,k2],.0085,.0020,sl,(hu,ul))],'uarm'+S,'elle'+S)
    n=32;mm=5;y1=u(np.cross(ax,qx));T=[];Bt=[]
    for a in np.linspace(-np.pi*.80,np.pi*.80,n):
        d=qx*np.cos(a)+y1*np.sin(a);h=np.linspace(-.0042,.0042,mm)[:,None]*ax;T.append(rm+d*(rr+.0026)+h);Bt.append(rm+d*(rr+.0004)+h)
    v,f=schale(np.array(T),np.array(Bt));W=np.zeros((len(v),len(seg)));W[:,seg['farm'+S]]=1;aus.append(('Ringband (Ellenbogen)','ellenbogen','L',v,f,W,np.tile(np.stack(np.broadcast_arrays(np.linspace(-1,1,mm)[None]*.004,np.zeros((n,mm)),np.linspace(0,1,n)[:,None]*.004),2).reshape(-1,3),(2,1)),None))
    lig('Außenband (Ellenbogen)','ellenbogen',[band([eo-x_*.002,rm+u(x_*.9+Z*.1)*(rr+.003)],[.007,.010,.013],.0022,sl,(hu,ra))],'uarm'+S,'elle'+S)
    # ---- Knorpel als Einfärbung der Knochen: Werte 0 bis 1 je Ecke
    kn={}
    def sweep(k,andere,c,winkel,zus,gr=None):
        o=np.zeros(len(k.v))
        for a in winkel:
            d=andere.ab(rx(k.v,c,a));mi=np.quantile(d[d<d.min()+.02],.002);o=np.maximum(o,1-np.clip((d-mi-zus)/.0025,0,1))
        return o
    m=(fe.v[:,1]<fu+.042);kn['femur']=np.where(m,np.maximum(sweep(fe,ti,K,range(-135,1,9),.0045),sweep(fe,pa,K,range(-85,6,9),.0050)),0)*(np.abs(lat(fe.v))<.040)
    e=fe.v-C;l=np.linalg.norm(e,axis=1);hals=u(np.array([s*.75,-.62,.08]));kn['femur']=np.maximum(kn['femur'],np.clip(1-(np.abs(l-r)-.0022)/.0014,0,1)*np.clip((.62-(e/l[:,None])@hals)/.12,0,1)*(l<r+.006))
    kn['tibia']=np.maximum(np.clip(1-(fe.ab(ti.v)-fe.ab(ti.v[ti.v[:,1]>top-.02]).min()-.0055)/.003,0,1)*(ti.n[:,1]>.35)*(ti.v[:,1]>top-.02),np.clip(1-(ta.ab(ti.v)-ta.ab(ti.v).min()-.0035)/.002,0,1)*(ti.v[:,1]<.15))
    kn['patella']=np.clip((-pa.n[:,2]-.15)/.3,0,1)*(pa.v[:,1]>pa.v[:,1].min()+.010)
    kn['fibula']=np.clip(1-(ta.ab(fi_.v)-ta.ab(fi_.v).min()-.0030)/.002,0,1)*(fi_.v[:,1]<.15)
    ts=np.maximum(sweep(ta,ti,F,range(-30,41,10),.0028),sweep(ta,fi_,F,range(-30,41,10),.0025));kn['talus']=np.maximum(ts*(ta.v[:,1]>F[1]-.012),np.clip(1-(np.minimum(ca.ab(ta.v),nv.ab(ta.v))-.0022)/.0015,0,1))
    e=hb.v-C;l=np.linalg.norm(e,axis=1);kn['hip bone']=np.clip(1-(l-r-.0062)/.002,0,1)*np.clip((-(hb.n*e).sum(1)/l-.35)/.25,0,1)
    e=hu.v-C2;l=np.linalg.norm(e,axis=1);sch=u(np.array([s*.72,-.62,.30]));kn['humerus']=np.clip(1-(np.abs(l-r2)-.0022)/.0014,0,1)*np.clip((.35-(e/l[:,None])@sch)/.15,0,1)*(l<r2+.006)
    m=hu.v[:,1]<hu.v[:,1].min()+.032;kn['humerus']=np.maximum(kn['humerus'],m*np.maximum(sweep(hu,ul,E,range(0,131,10),.0030),sweep(hu,ra,E,range(0,131,10),.0030)))
    e=sc.v-C2;l=np.linalg.norm(e,axis=1);kn['scapula']=np.clip(1-(l-r2-.0050)/.0015,0,1)*np.clip((-(sc.n*e).sum(1)/l-.45)/.25,0,1)
    kn['ulna']=np.clip(1-(hu.ab(ul.v)-hu.ab(ul.v).min()-.0030)/.002,0,1);kn['radius']=np.clip(1-(hu.ab(ra.v)-hu.ab(ra.v).min()-.0035)/.002,0,1)
    return aus,kn
