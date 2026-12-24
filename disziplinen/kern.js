// Muskelgruppen, Ausgleichsübungen und Hilfen, die alle Disziplinen teilen
{
const M={
delta:['Vorderer Deltamuskel','f','Hebt den Arm nach vorn.','M42 77C56 76 65 88 65 107C56 109 50 103 46 94Z'],
pec:['Großer Brustmuskel','f','Führt den Oberarm nach vorn und zur Körpermitte.','M3 84C18 78 34 80 44 88C50 98 46 110 38 116C24 122 10 120 3 114Z'],
serr:['Vorderer Sägemuskel','f','Schiebt das Schulterblatt nach vorn und hält es am Brustkorb.','M30 122L42 114L42 146L22 143C26 136 28 130 30 122Z'],
bic:['Bizeps','f','Beugt den Ellenbogen und bremst die Armstreckung.','M50 111C58 108 66 114 69 132C72 148 70 158 66 162C58 156 52 136 50 111Z'],
ffl:['Unterarmbeuger','f','Beugen Handgelenk und Finger.','M66 168C76 166 82 178 88 200C92 214 92 222 90 226L85 226C78 208 70 190 66 168Z'],
rect:['Gerader Bauchmuskel','f','Beugt den Rumpf und verhindert ein Hohlkreuz.','M2 121L16 122C19 150 17 190 10 222L2 228Z'],
obl:['Schräge Bauchmuskeln','f','Drehen den Rumpf. Äußerer Schräger der einen und innerer der anderen Seite arbeiten zusammen.','M20 147L41 149C37 168 32 182 36 196L40 214C30 214 22 212 15 210C19 190 21 168 20 147Z'],
ilio:['Hüftbeuger (Iliopsoas)','f','Zieht den Oberschenkel nach vorn oben. Liegt in der Tiefe.','M12 214C22 216 32 218 40 218C32 230 22 240 14 246C12 236 11 226 12 214Z'],
quad:['Quadrizeps','f','Streckt das Knie. Ein Anteil beugt zusätzlich die Hüfte.','M40 224C48 250 44 290 34 314C28 318 20 316 17 310C16 285 18 262 22 244C28 238 36 232 40 224Z'],
add:['Adduktoren','f','Ziehen das Bein zur Mitte und stabilisieren das Becken.','M4 240C10 244 16 248 20 246C17 268 15 285 14 300C8 282 4 262 4 240Z'],
tib:['Vorderer Schienbeinmuskel','f','Zieht den Fuß nach oben.','M24 326C32 330 36 346 32 366C28 384 24 394 20 398C18 376 18 346 24 326Z'],
trap:['Trapezmuskel und Rautenmuskeln','b','Ziehen das Schulterblatt zur Wirbelsäule.','M2 52L10 54C14 66 28 72 42 78C32 88 22 96 16 112C12 130 6 146 2 154Z'],
deltp:['Hinterer Deltamuskel','b','Führt den Arm nach hinten.','M42 77C56 76 65 88 65 107C56 109 51 103 47 94Z'],
infra:['Außenrotatoren der Schulter','b','Drehen den Oberarm nach außen und zentrieren das Gelenk.','M20 98C28 89 38 87 46 95C47 106 38 114 25 116C19 112 18 105 20 98Z'],
tri:['Trizeps','b','Streckt den Ellenbogen.','M50 111C60 106 68 116 71 136C73 150 72 158 70 162C60 160 52 138 50 111Z'],
fex:['Unterarmstrecker','b','Strecken Handgelenk und Finger.','M67 168C78 166 84 180 89 200C93 214 93 222 91 226L85 226C78 208 71 190 67 168Z'],
lat:['Breiter Rückenmuskel','b','Zieht den Oberarm nach hinten und unten.','M16 122C28 121 40 118 45 114C44 140 40 162 34 176C26 184 18 187 10 189C9 165 12 142 16 122Z'],
ere:['Rückenstrecker','b','Richtet den Rumpf auf und hält ihn stabil.','M1 160L8 148L9 192L14 191C14 203 12 212 8 220L1 224Z'],
gmed:['Mittlerer Gesäßmuskel','b','Spreizt das Bein ab und hält das Becken waagerecht.','M16 194C25 186 34 187 38 199C42 211 44 222 43 230C35 214 25 206 14 205Z'],
gmax:['Großer Gesäßmuskel','b','Streckt die Hüfte.','M3 226C8 208 22 207 33 216C43 228 46 246 40 256C28 262 12 260 4 250Z'],
ham:['Hintere Oberschenkel­muskeln','b','Beugen das Knie und strecken die Hüfte.','M6 262C18 266 32 266 44 259C44 282 38 300 33 316C26 312 20 314 14 318C9 300 6 282 6 262Z'],
calf:['Wadenmuskeln','b','Strecken den Fuß und drücken den Ballen in den Boden.','M13 326C20 320 28 320 34 326C40 342 36 362 26 378C18 374 12 360 13 326Z']};
const E=[
['Brust und Schulter vorn','Oberer Rücken und Schulter hinten','trap deltp infra lat','Bremsen den Arm nach Wurf und Stoß und halten die Schulter beim Laufen offen.',[['Rudern mit Kurzhantel, einarmig','Beide Seiten trainieren, Schulterblatt bewusst zurückziehen'],['Face Pull am Band oder Kabel','Ellenbogen auf Schulterhöhe'],['Außenrotation am Band','Ellenbogen bleibt am Körper']]],
['Trizeps','Bizeps','bic','Bremst die schnelle Streckung im Ellenbogen.',[['Hammercurl, langsam absenken','Betont die bremsende Arbeit'],['Klimmzug im Untergriff','Trainiert den breiten Rückenmuskel gleich mit']]],
['Unterarmbeuger','Unterarmstrecker','fex','Entlasten Handgelenk und Ellenbogen.',[['Handgelenkstrecken mit leichter Hantel','Unterarm aufgelegt, Handrücken oben'],['Finger gegen ein Gummiband spreizen','Gut für zwischendurch']]],
['Quadrizeps','Hintere Oberschenkelmuskeln','ham','Schützen das Knie und helfen bei der Hüftstreckung.',[['Rumänisches Kreuzheben, einbeinig','Zeigt Seitenunterschiede deutlich'],['Nordic Hamstring Curl','Anspruchsvoll, mit Unterstützung beginnen']]],
['Gesäß','Hüftbeuger','ilio','Ziehen das Bein schnell unter den Körper.',[['Knieheben im Stand gegen Band','Becken bleibt gerade'],['Ausfallschritt mit aufrechtem Rumpf','Hält den Hüftbeuger auch beweglich']]],
['Hüftabspreizer','Adduktoren','add','Halten Becken und Knie in der Spur.',[['Copenhagen Plank','Mit gebeugtem Knie beginnen'],['Seitlicher Ausfallschritt','Langsam in die Tiefe']]],
['Wade','Vorderer Schienbeinmuskel','tib','Zieht den Fuß an und stabilisiert die Landung.',[['Zehenheben an der Wand','Fersen bleiben am Boden'],['Fuß anziehen gegen Band','Langsam zurückführen']]],
['Rückenstrecker','Gerader Bauchmuskel','rect','Hält den Rumpf gegen das Hohlkreuz.',[['Dead Bug','Lendenwirbelsäule bleibt am Boden'],['Unterarmstütz','Becken nicht absinken lassen']]],
['Hauptdrehung des Rumpfs','Drehung zur Gegenseite','obl','Würfe, Stöße und Sprünge drehen meist nur in eine Richtung. Die andere Seite muss bremsen können.',[['Medizinballwurf zur Gegenseite','Gleiche Technik, andere Richtung'],['Pallof Press, beide Seiten','Der Rumpf widersteht der Drehung'],['Leichte Würfe mit dem anderen Arm','Mit deutlich leichterem Gerät'],['Drehung mit Medizinball, abrupt stoppen','Trainiert das Bremsen für den Block']]],
['Bauch und schräge Vorspannung','Rückenstrecker','ere','Hält den Rumpf in Vorneigung.',[['Rückenstrecken auf der Schrägbank','Nicht ins Hohlkreuz ziehen'],['Bird Dog','Arm und Bein diagonal strecken']]]];


// Zuglinien: Name|Seite D, G oder B|Arbeitsweise k, e, i|Hauptmuskeln|Gegenspieler|Hinweis
const W={k:'konzentrisch',e:'exzentrisch',i:'isometrisch'};
const D=[];
window.ATLAS={M,E,D,add(d){for(const k in d.ph){const p=d.ph[k],z=l=>l.map(x=>{const a=x.split('|');a[2]=W[a[2]];return a});d.ph[k]={n:p[0],t:p[1],m:z(p[2]),...(p[3]?{m2:z(p[3])}:{})}}if(d.griff)for(const o of[d.ps,...d.tech.map(t=>t.ps||{})])for(const k in o)o[k].fa??=d.griff;d.tech.forEach(t=>{t.id=d.id+'-'+t.k;t.dur=t.dur||d.dur;t.p=Object.fromEntries(t.seq.map(q=>q.replace('_','')).map(q=>[q,(t.ps||{})[q]||d.ps[q]]));t.key=t.seq.map(q=>q.replace('_',''));t.hid=t.seq.map(q=>q[0]=='_')});D.push(d)},
 // Laufzyklus: Aus einem halben Schritt entsteht der zweite mit vertauschten Seiten. {D} und {G} werden zu rechts und links
 takt(h,zu){const t=s=>s.replace(/\{(D|G)(e?)\}/g,(_,x,e)=>'{'+(x=='D'?'G':'D')+e+'}'),o={...h};for(const k in zu)o[zu[k]]=[t(h[k][0]),t(h[k][1]),h[k][2].map(m=>{const a=t(m).split('|'),w=x=>x=='D'?'G':x=='G'?'D':x;a[1]=w(a[1]);for(const i of[3,4])a[i]=a[i].replace(/:(D|G)/g,(_,x)=>':'+w(x));return a.join('|')})];return o},
 // Tauscht die Körperseiten einer Haltung
 flip(p,dx=0){const q={...p,b:[...p.b],r:[...(p.r||[0,0,0])]};q.b[0]+=dx;q.b[1]*=-1;q.b[3]*=-1;if(q.b[5])q.b[5]*=-1;q.r[0]*=-1;q.r[2]*=-1;[q.ld,q.lg]=[p.lg,p.ld];const um=f=>f&&f.map((v,i)=>i==0?v+dx:i==1||i==2?-v:v);[q.fd,q.fg]=[um(p.fg),um(p.fd)];[q.ad,q.ag]=[p.ag,p.ad];if(p.st)q.st=[p.st[0]=='D'?'G':'D',p.st[1]+dx,p.st[2]&&-p.st[2],p.st[3]];return q},
 // Verschiebt und dreht eine Haltung auf der Bahn: Ort des Ballens (X, Z), Laufrichtung h und Seitneigung ro in Grad (+ nach rechts)
 ort(p,X,Z=0,h=0,ro=0){const c=Math.cos(h*Math.PI/180),s=Math.sin(h*Math.PI/180),R=(x,z)=>[X+x*c-z*s,Z+x*s+z*c],q={...p,b:[...p.b]};let z=q.b[1];if(ro){z+=Math.sin(ro*Math.PI/180)*q.b[2];q.b[2]*=Math.cos(ro*Math.PI/180);q.b[5]=(q.b[5]||0)+ro}
  [q.b[0],q.b[1]]=R(q.b[0],z);q.b[3]+=h;for(const k of['fd','fg'])if(p[k]){const f=[...p[k]];[f[0],f[1]]=R(f[0],f[1]);f[2]+=h;q[k]=f}if(p.st){q.st=[...p.st];q.st[1]+=X;if(Z)q.st[2]=(q.st[2]||0)+Z}return q},
 // Anlauf Schritt für Schritt: C = Bodenkontakte {x, z, h, ro, s: Fuß D oder G, u: 0 tiefe Beschleunigung bis 1 aufrechter Lauf, g: eigene Werte für diesen Schritt}.
 // Je Kontakt vier Haltungen: a Aufsetzen, b Mittelstütz, c Abdruck, d Flug. v(i) = Tempo, um = Änderung einzelner Haltungen, bis = letzter Teil des letzten Kontakts
 anlauf({C,v,name='x',um=p=>p,bis='c',x0=null,sp}){const T0=ATLAS.tief,T1=ATLAS.hoch_,mix=(a,b,t)=>Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*t):a+(b-a)*t,H={},seq=[],dur={},N=C.length,pr=C.map(c=>{const g={};for(const k in T1)g[k]=mix(T0[k],T1[k],Math.max(0,Math.min(1,c.u??1)));return ATLAS.lauf({...g,...c.g})});let last=x0;
  const add=(i,t,p)=>{const k=name+i+t;p=um(p,i,t,C[i])||p;H[k]=p;seq.push('_'+k);if(last)dur[k]=Math.max(25,Math.round(Math.hypot(p.b[0]-last[0],p.b[1]-last[1])/v(i)*1000));last=[p.b[0],p.b[1]]},ha=(i,t)=>{const c=C[i],q=pr[i][{a:'k1',b:'k2',c:'k3'}[t]],p=c.s=='D'?q:ATLAS.flip(q);const q_=(c.s=='D'?1:-1)*(c.sp??.028),h_=(c.h||0)*Math.PI/180;return ATLAS.ort(p,c.x-q_*Math.sin(h_),(c.z||0)+q_*Math.cos(h_),c.h||0,c.ro||0)};
  for(let i=0;i<N;i++){const c=C[i];for(const t of'abc'){if(c.ab&&t<c.ab)continue;add(i,t,ha(i,t));if(i==N-1&&t==bis)return{H,seq,dur}}const n=C[i+1],A=ha(i,'c').b,B=n?ha(i+1,'a').b:null,f=c.s=='D'?pr[i].k3b:ATLAS.flip(pr[i].k3b),q=ATLAS.ort({...f,b:[0,...f.b.slice(1)]},0,0,n?(c.h||0)/2+(n.h||0)/2:c.h||0,n?(c.ro||0)/2+(n.ro||0)/2:c.ro||0);if(B){q.b[0]=(A[0]+B[0])/2;q.b[1]=(A[1]+B[1])/2;q.b[2]=Math.max(A[2],B[2])+.004}else{q.b[0]=A[0]+.4;q.b[1]=A[1]}add(i,'d',q)}return{H,seq,dur}},
 // Grenzhaltungen für den Anlauf: tiefe Beschleunigung und aufrechter Lauf
 tief:{lean:41,yaw:5,step:1.9,hh:.81,bal:[-.05,-.23,-.45],fer:[16,32,72],arm:[70,72,82],td:[33,-4,0,16,2],sw1:[34,4,0,104,0],ms:[14,-4,0,36,-20],sw2:[70,4,0,108,-4],to:[-13,-4,0,13,34],up:[100,0,0,100,-10],fo:[6,0,0,56,30],re:[70,0,0,74,-10],fx:0,fh:.81},
 hoch_:{lean:8,yaw:6,step:1.9,hh:.86,bal:[.21,-.02,-.362],fer:[10,20,74],arm:[56,62,88],td:[33,-4,0,16,2],sw1:[20,4,0,120,8],ms:[14,-4,0,36,-20],sw2:[50,4,0,122,0],to:[-13,-4,0,13,34],up:[79,0,0,92,-6],fo:[-20,0,0,54,34],re:[56,0,0,46,-2],fx:0,fh:.86},
 arm:(f,el=90,a=8,ro=18,x={})=>({sh:[f,a,ro],el,...x}),
 // Gebeugter Arm im Brustkorb-System (außen, oben, vorn von der Schulter aus) mit geradem Handgelenk: Ort des Handgelenks, Ellenbogenrichtung, Handfläche
 beuge:(W,po,pa)=>{const v=(a,b,k)=>a.map((x,i)=>x+b[i]*k),L=a=>Math.hypot(...a),u=a=>a.map(x=>x/L(a)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),l1=.275,l2=.247,d=u(W),l=L(W),q=u(v(po,d,-dot(po,d))),c=(l1*l1+l*l-l2*l2)/(2*l1*l),e=v(d.map(x=>x*l1*c),q,l1*Math.sqrt(Math.max(0,1-c*c)));return[...W,...po,...u(v(W,e,-1)),...pa]},
 // Gestreckter Arm: Länge, Richtung außen/oben/vorn, Ellenbogenrichtung, Handfläche
 A:(l,x,y,z,px=.6,py=-.2,pz=-.7,q=[-1,-.1,.2])=>{const n=l/Math.hypot(x,y,z);return ATLAS.beuge([x*n,y*n,z*n],[px,py,pz],q)}};
}
