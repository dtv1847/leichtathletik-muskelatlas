{
const{arm}=ATLAS,K={
h1:{b:[0,0,0,5,13],r:[-10,6,0],ld:[-10,-3,0,9,35],lg:[100,0,0,92,-6],st:['D',-1.95],ad:arm(95,40),ag:arm(-45,80)},
h2:{b:[-.95,0,1.12,3,24],r:[-10,14,0],ld:[-14,10,0,52,30],lg:[101,0,0,26,-4],ad:arm(112,22,6,8),ag:arm(-38,80)},
h3:{b:[-.12,0,1.215,2,29],r:[-8,17,0],ld:[22,74,0,100,-18],lg:[92,0,0,10,4],ad:arm(108,18,6,8),ag:arm(-30,85)},
h4:{b:[.42,0,1.135,-2,22],r:[2,12,0],ld:[74,52,0,112,-12],lg:[52,0,0,6,14],ad:arm(38,45,26),ag:arm(-4,88)},
h5:{b:[0,0,0,-4,13],r:[8,5,0],ld:[98,16,0,106,-8],lg:[14,-3,0,6,22],st:['G',1.06],ad:arm(-38,82,14),ag:arm(45,88)},
h6:{b:[0,0,0,-6,12],r:[11,3,0],ld:[88,2,0,84,-8],lg:[-12,-3,0,12,33],st:['G',1.06],ad:arm(-60,88),ag:arm(58,82)}};
const low=(p,d,l)=>({...p,b:p.b.map((v,i)=>i==2&&!p.st?v-d:i==4?v-l:v),r:[p.r[0],p.r[1]*.55,p.r[2]]}),K4=Object.fromEntries(Object.entries(K).map(([k,p])=>[k,low(p,.075,6)]));
ATLAS.huerdeTief=K4;

// ---- Schleife von Hürde zu Hürde nach echten Maßen (Meter). ab = Abdruck vor, la = Landung hinter der Hürde, s = Schritte bis zum nächsten Abdruck
const W={
f100:{n:'100 m Frauen',h:.838,d:8.5,gr:1.68,ab:2.09,la:1.07,s:[1.62,1.89,1.83],kn:24,sink:.05},
m110:{n:'110 m Männer',h:1.067,d:9.14,gr:1.87,ab:2.24,la:1.56,s:[1.40,2.04,1.90],kn:14,sink:.09},
f400:{n:'400 m Frauen',h:.762,d:35,gr:1.75,ab:2.0,la:1.1,z:15,kn:22,sink:.05},
m400:{n:'400 m Männer',h:.914,d:35,gr:1.83,ab:2.22,la:1.28,z:13,kn:18,sink:.06}};
for(const k of['f400','m400']){const w=W[k],l=(w.d-w.ab-w.la)/w.z;w.s=Array.from({length:w.z},()=>l)}
ATLAS.huerdenMasse=W;
const sp=ATLAS.sprintLauf,gp=ATLAS.sprintPhasen,mv=(p,dx)=>({...p,b:p.b.map((v,i)=>i?v:v+dx),...(p.fd?{fd:p.fd.map((v,i)=>i?v:v+dx)}:{}),...(p.fg?{fg:p.fg.map((v,i)=>i?v:v+dx)}:{})}),HH=.87,
tief=p=>({...p,b:p.b.map((v,i)=>i==2?HH:v)});
// Alle Längen werden auf das 1,70 m große Modell umgerechnet. q = Hürdenhöhe geteilt durch Körpergröße
const bau=(w,gr)=>{const k=1.70/gr,q=w.h/gr,H=w.h*k,T=w.ab*k,L=w.la*k,cyc=w.d*k,o=(q-.499)/.072,c=(a,b)=>a+(b-a)*Math.max(-1.2,Math.min(1.6,o)),p={},
 x0=-T+c(.18,.14),h0=c(.915,.937),x1=L-.07,h1=c(.90,.912),hA=Math.max(H+.205,1.085+(q-.499)*1.11);
 // Flugbahn der Hüfte: Parabel durch Abdruck, höchsten Punkt und Landung
 const u=Math.sqrt(hA-h0),v=Math.sqrt(hA-h1),xa=x0+(x1-x0)*u/(u+v),kf=(hA-h0)/((xa-x0)**2),hy=x=>hA-kf*(x-xa)**2;
 const F=x=>({x,h:hy(x)}),a=F(Math.min(-.78,(x0-.12)*.55-.12)),b=F(-.24),d=F(.17),e=F(Math.min(x1-.22,.5)),nei=c(23,28);
 // Schwungfuß angezogen: Lage über das Sprunggelenk (ax, ay), Fußspitze um an Grad nach oben
 const zu=(ax,ay,an,po)=>{const r=an*Math.PI/180,C=Math.cos(r),S_=Math.sin(r);return[ax-.13*(1-C),-.09,0,ay-.066*C+.13*S_,-an,po]};
 p.t0={b:[-T-.16,0,c(.855,.845),-4,c(6,4)],r:[8,3,0],fd:[-T-.13,.045,0,0,12],lg:[34,0,0,122,5],ad:arm(-25,85),ag:arm(20,90)};
 p.t1={b:[x0,0,h0,5,12],r:[-10,5,0],fd:[-T-.13,.045,0,0,62],lg:[c(102,112),0,0,c(92,86),-6],ad:arm(92,45),ag:arm(-45,80)};
 p.f1={b:[a.x,0,a.h,3,nei*.8],r:[-10,11,0],ld:[-14,12,0,56,14],fg:zu(Math.min(-.116,a.x+.815),H+.125,80,[0,.9,.5]),ad:arm(110,22,6,8),ag:arm(-38,80)};
 p.f2={b:[b.x,0,b.h,2,nei],r:[-8,13,0],ld:[14,c(65,72),c(-14,-20),98,-14],fg:zu(.47,H+.03,52,[0,1,.4]),ad:arm(106,18,6,8),ag:arm(-30,85)};
 p.f3={b:[d.x,0,d.h,0,nei*.88],r:[-2,10,0],ld:[44,c(75,82),c(-14,-20),112,-16],lg:[66,0,0,9,-4],ad:arm(66,32,20),ag:arm(-14,88)};
 p.f4={b:[e.x,0,e.h,-3,nei*.62],r:[5,8,0],ld:[86,38,0,116,-10],lg:[36,0,0,8,4],ad:arm(4,62,24),ag:arm(18,88)};
 p.l1={b:[x1,0,h1,-4,11],r:[8,5,0],ld:[94,12,0,104,-8],fg:[L-.13,-.045,0,0,18],ad:arm(-38,82,14),ag:arm(45,88)};
 p.l2={b:[L+.27,0,HH-w.sink*.35,-6,11],r:[11,3,0],ld:[88,2,0,88,-8],fg:[L-.13,-.045,0,0,58],ad:arm(-60,88),ag:arm(58,82)};
 const kon=[];let x=L;w.s.forEach((s,i)=>{x+=s*k;kon.push(x)});
 // Kontakte zwischen den Hürden: ungerade = Bein D, gerade = Bein G; der letzte ist wieder der Abdruck
 const seq=['_t0','t1','f1','f2','f3','_f4','l1','_l2'],n=kon.length,vor=(X,Y)=>(X+.29+Y-.07)/2,fl=(bein,X)=>{const y=tief(bein=='D'?sp.k3b:sp.k7);return{...y,b:y.b.map((v,i)=>i?v:X)}};
 p.v0=fl('G',(L+.27+kon[0]-.07)/2);seq.push('_v0');
 for(let i=0;i<n-1;i++){const D_=i%2==0,y=D_?[sp.k1,sp.k2,sp.k3]:[sp.k4,sp.k5,sp.k6],off=D_?0:1.9;['a','m','o'].forEach((z,j)=>p[z+i]=tief(mv(y[j],kon[i]-off)));p['v'+(i+1)]=fl(D_?'D':'G',i<n-2?vor(kon[i],kon[i+1]):(kon[i]+.29+cyc-T-.16)/2);
  seq.push(...['a','m','o','v'].map(z=>'_'+z+(z=='v'?i+1:i)))}
 // Sichtbare Schritte
 const zeig=n==3?{a0:'s1',a1:'s2',v2:'s3'}:{a0:'s1',['a'+(n>>1)]:(n>>1)%2?'szg':'szd',['v'+(n-1)]:'s3'},sq=seq.map(z=>{const y=zeig[z.slice(1)];if(!y||z[0]!='_')return z;p[y]=p[z.slice(1)];return y});
 return{ps:p,seq:sq,cyc,an:['huerde',{h:H,d:cyc}],H,hA,q,kon}};
ATLAS.huerdenBau=bau;
// Zwischenschritte übernehmen die Muskelabfolge des Sprints
const extra={},proto={};for(let i=0;i<14;i++){const g=i%2==0?['k1','k2','k3','k3b']:['k4','k5','k6','k7'];extra['a'+i]=gp[g[0]];extra['m'+i]=gp[g[1]];extra['o'+i]=gp[g[2]];extra['v'+(i+1)]=gp[g[3]]}
extra.v0=gp.k7;extra.l2=['Abdruck nach der Hürde','Aus der Landung wird sofort wieder gesprintet. Das Nachziehbein macht den ersten Schritt.',['Fußstreckung|G|k|calf|tib|Kurzer Abdruck.','Hüftstreckung|G|k|gmax ham|ilio|Schiebt den Körper weiter.','Knie halten|D|k|ilio quad|gmax ham|Bleibt hoch und führt in den ersten Schritt.','Arm {D} nach hinten|D|k|deltp lat|delta|Der weite Armzug endet kräftig nach hinten.']];
extra.t0=['Aufsatz zum Abdruck','Der letzte Schritt ist etwas kürzer. Der Fuß setzt schnell unter dem Körper auf, die Hüfte beginnt zu steigen.',['Hüftstreckung|D|k|gmax ham|ilio|Beginnt mit dem Bodenkontakt.','Knie stabilisieren|D|e|quad|ham|Darf nicht nachgeben, sonst wird der Abdruck zu flach.','Fuß versteifen|D|e|calf|tib|Kurzer, harter Kontakt.','Schwungbein vorziehen|G|k|ilio quad|gmax ham|Eng gefaltet und schnell.']];
extra.f4=['Schwungbein zum Boden','Das Schwungbein drückt aktiv nach unten, das Nachziehbein kommt vor den Körper.',['Schwungbein senken|G|k|gmax ham|ilio quad|Verkürzt die Flugzeit.','Knie nach vorn führen|D|k|ilio add|gmax gmed|Hoch bis vor die Brust.','Fuß vorspannen|G|i|calf tib||Bereitet die Landung vor.']];
const wie=(n,t,q)=>[n,t,gp[q][2]],tech=Object.entries(W).map(([k,w])=>{const B=bau(w,w.gr);return{k,n:w.n,...B,w,hg:w.gr,tempo:w.d>20?5:3.4,fol:1,weit:.7,weg:1,info:'',wieBau(gr){const b=bau(w,gr);Object.assign(this,{hg:gr,cyc:b.cyc,an:b.an,H:b.H,hA:b.hA,q:b.q,kon:b.kon,ps:b.ps,p:Object.fromEntries(this.key.map(z=>[z,b.ps[z]])),id:'huerden-'+k+'-'+gr})}}});
ATLAS.add({id:'huerden',name:'Hürden',gr:'Lauf',seite:['Nachziehbein','Nachziehbein','Schwungbein'],
info:'Eine Schleife von Hürde zu Hürde. Hüftbeuger, Adduktoren und seitliche Hüfte brauchen Kraft und viel Beweglichkeit, und zwar links und rechts verschieden.',ps:{},start:'f2',tech,
ph:{
t1:['Abdruck zur Hürde','Der Angriff geht nach vorn. Das Schwungbein hebt mit gebeugtem Knie, der Oberkörper folgt.',['Hüftstreckung|D|k|gmax ham|ilio|Vollständiger Abdruck vom Ballen.','Fußstreckung|D|k|calf|tib|Kurzer, schneller Kontakt.','Knie des Schwungbeins heben|G|k|ilio quad|gmax ham|Das Knie führt, der Fuß folgt.','Rumpf vorneigen|B|k|rect ilio|ere|Beginnt schon beim Abdruck.']],
f1:['Schwungbein öffnen','Der Unterschenkel schwingt nach vorn, die Fußspitze bleibt nach oben angezogen. Der Gegenarm greift zum Fuß.',['Kniestreckung|G|k|quad|ham|Schnell, aber nicht durchgedrückt.','Fußspitze anziehen|G|i|tib|calf|Die Fußspitze zeigt nach oben, die Ferse zur Hürde.','Rückseite dehnen|G|e|ham gmax|ilio quad|Hier ist die Oberschenkelrückseite am stärksten gedehnt.','Hüftbeuger gedehnt|D|e|ilio|gmax|Das Nachziehbein bleibt zunächst hinten.','Gegenarm vorführen|D|k|delta|lat|Gleicht das Schwungbein aus.']],
f2:['Über der Hürde','Der Oberkörper ist vorgeneigt, das Nachziehbein liegt seitlich angewinkelt.',['Nachziehbein abspreizen|D|k|gmed|add|Oberschenkel und Unterschenkel liegen fast waagerecht.','Fuß anziehen|D|i|tib|calf|Verhindert das Hängenbleiben.','Vorneigung halten|B|i|rect obl|ere|Hält den Körperschwerpunkt flach.','Schwungbein senken|G|k|gmax ham|ilio|Der Fuß sucht sofort den Boden.','Schwungfuß angezogen halten|G|i|tib|calf|Bis kurz vor der Landung, dann setzt der Ballen auf.']],
f3:['Nachziehbein vorziehen','Das Knie des Nachziehbeins zieht unter der Achsel nach vorn.',['Knie nach vorn ziehen|D|k|ilio add|gmax gmed|Das Knie kommt vor den Körper.','Schwungbein senken|G|k|gmax ham|ilio quad|Aktiv nach unten und hinten.','Rumpfdrehung ausgleichen|B|i|obl rect|ere|Der weite Armzug hält die Schultern gerade.']],
l1:['Landung','Der Fuß landet auf dem Ballen unter der Hüfte. Die Ferse bleibt oben.',['Landung stabilisieren|G|e|calf|tib|Kein Absinken auf die Ferse.','Knie stabilisieren|G|i|quad|ham|Fast gestreckt und hart.','Becken stabilisieren|G|i|gmed|add|Hoher Druck auf einer Seite.','Nachziehbein halten|D|i|ilio|gmax|Das Knie bleibt hoch.']],
s1:wie('Erster Schritt','Der kürzeste der drei Schritte. Nach der Landung muss das Tempo sofort wieder aufgenommen werden.','k1'),
s2:wie('Zweiter Schritt','Der längste und schnellste Schritt zwischen den Hürden.','k4'),
...Object.fromEntries([['szd','k1'],['szg','k4']].map(([a,b])=>[a,wie('Zwischenlauf','Gleichmäßiger Sprint im festen Schrittrhythmus. Bei ungerader Schrittzahl führt immer dasselbe Schwungbein, bei gerader wechselt es.',b)])),
s3:wie('Letzter Schritt','Etwas kürzer als der vorige. Er bereitet den Abdruck vor und bringt den Fuß schnell unter den Körper.','k7'),
...extra}});
}
