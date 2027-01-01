{
// Zwei Läufer: Die Hauptfigur übernimmt den Stab mit der aktiven Hand (D), der zweite Läufer bringt ihn mit der Gegenhand (G).
const{arm,A,ort}=ATLAS;
// Hand hinten zum Annehmen: Ort des Handgelenks (außen, oben, vorn von der Schulter aus), Ellenbogen, Finger, Handfläche
const AN={
s:[.13,-.22,-.41, .7,.6,.1, .55,-.50,-.67, -.25,.55,-.80],
d:[.12,-.17,-.435, .7,.6,.1, .15,-.10,-.98, -.1,1,.0],
w:[.12,-.34,-.335, .8,.3,.2, .45,-.80,-.40, -.2,-.40,-.90],
v:[.20,-.15,-.41, .7,.5,.1, .35,-.05,-.93, -.35,.9,.2]};
// Arm nach vorn zum Übergeben
const AB={
s:[.01,-.19,.45, .7,-.7,-.2, .0,.05,1, -1,0,.05],
d:[.01,-.02,.485, .7,-.7,-.2, .0,-.25,.97, -1,.0,-.05],
w:[.01,-.39,.30, .7,-.5,-.5, .0,-.20,.98, -1,.0,-.05],
v:[-.02,-.05,.455, .7,-.7,-.2, .0,.0,1, -1,0,.0]};
// Richtung des Stabs in der Hand bei der Übergabe
const IM={s:[.05,1,0],d:[.93,.36,0],w:[.42,.91,0],v:[.10,1,0]};
const bau=(typ,o)=>{const L=o.L,C=[{x:.86,s:'G',u:o.u0}];L.forEach((l,i)=>C.push({x:C[i].x+l,s:i%2?'G':'D',u:Math.min(1,o.u0+(1-o.u0)*(i+1)/o.auf)}));
 const N=C.length,ue=o.ue,V=i=>(L[Math.min(i,L.length-1)])*(i?o.f:o.f*.9);
 // Arm bleibt ab dem Aufsetzen von Schritt ue-1 hinten, Übergabe im Mittelstütz von Schritt ue
 const teil={a:0,b:.25,c:.5,d:.75},zu=(i,t)=>i+teil[t];
 const um=(p,i,t)=>{const z=zu(i,t);if(z>=ue-o.vor&&z<=ue+.3){const q={...p,ad:AN[typ],r:[...p.r]};q.r[0]*=.4;if(typ=='v'){q.r[0]=22;q.r[2]=62}return q}if(typ=='v'&&z<ue-o.vor){const q={...p,r:[...p.r]};q.r[0]+=14;q.r[2]=66;return q}return p};
 const M=ATLAS.anlauf({C,v:V,name:'a',x0:[-.02,0],um,bis:'d'});
 const H={...M.H},seq=[...M.seq],dur={...M.dur};H.s0=o.s0;H.s1=o.s1;seq.unshift('s0','_s1');dur.s1=o.t1;dur.a0a=o.t0;
 const nenn=(k,neu)=>{seq[seq.indexOf('_'+k)]=neu;H[neu]=H[k];dur[neu]=dur[k];delete H[k]};for(const[k,neu]of o.z)nenn(k,neu);
 const key=seq.map(q=>q.replace('_','')),t=[0];key.slice(1).forEach((k,i)=>t.push(t[i]+dur[k]));
 // Bringer: läuft gleichmäßig mit Höchsttempo und ist bei der Übergabe um gap Meter dahinter, im gleichen Schritt
 const iu=key.findIndex(k=>k==o.z.find(z=>/^ue/.test(z[1]))[1]),tu=t[iu],step=o.sp,CP=[],xu=C[ue].x-o.gap;for(let j=-Math.ceil(tu*o.v/1000/step)-1;j<=N-1-ue;j++)CP.push({x:xu+j*step,z:o.dz,s:(ue+j)%2==0?C[0].s:(C[0].s=='G'?'D':'G'),u:1,j,sp:.028});
 const up=(p,i,t_)=>{const z=CP[i].j+teil[t_],q={...p,r:[...p.r]};if(z>=-.5&&z<=.3){q.ag=AB[typ];q.r[0]*=.4}else if(z>.6){const f=Math.min(1,(z-.6)/2.2);q.b=[...q.b];q.b[4]-=8*f;q.ag=arm(-10+20*(i%2),84);}q.fa=[.25,z>.45?.25:.9];return q};
 const vp=i=>{const j=CP[i].j;return j<.9?o.v:o.v*Math.max(.55,1-.13*j)},P=ATLAS.anlauf({C:CP,v:vp,name:'p',um:up,bis:'d'}),pk=P.seq.map(q=>q.slice(1));let tp=0;const pt=[0];pk.slice(1).forEach((k,i)=>pt.push(pt[i]+P.dur[k]));
 const pu=pk.indexOf('p'+CP.findIndex(c=>c.j==0)+'b'),off=tu-pt[pu];
 return{seq,ps:H,dur,partner:{key:pk,p:P.H,t:pt.map(x=>x+off)},stab:{t:tu,im:IM[typ]},marke:P.H[pk[pt.findIndex(x=>x+off>=0)]].b[0]}};
const S0={b:[-.32,0,.755,10,34],r:[14,6,78,-18],fd:[-.22,.09,6,0,8],fg:[-.60,-.09,4,0,42],ad:arm(-30,78),ag:arm(30,84)},
 S1={b:[0,0,0,6,38],r:[-6,4,0],ld:[2,-2,0,10,30],lg:[98,0,0,102,-10],st:['D',-.10,.09],ad:arm(94,75),ag:arm(-62,62)},
 V0={b:[-.24,0,.845,20,6],r:[34,2,68,-4],fd:[-.22,.09,14,0,0],fg:[-.56,-.09,8,0,28],ad:arm(-20,60,16),ag:arm(24,80)},
 V1={b:[0,0,0,10,22],r:[16,3,60],ld:[2,-2,0,12,28],lg:[78,0,0,88,-6],st:['D',-.10,.09],ad:arm(60,80),ag:arm(-45,75)};
const o1={L:[1.14,1.28,1.40,1.50,1.58,1.66,1.72,1.78,1.82,1.86,1.88],u0:0,auf:6,ue:8,vor:1.0,v:8.5,f:4.55,s0:S0,s1:S1,t1:420,t0:140,sp:1.86},
 z=t=>[['a1c','abl'],['a4b','bes'],['a7b','sig'+t],['a8b','ue'+t],['a10c','wei']],
 GAP={s:[1.17,.42],d:[1.29,.40],w:[.94,.41],v:[1.25,.25]};
const T=(k,typ,n,ex={})=>{const o={...o1,z:z(typ),gap:GAP[typ][0],dz:GAP[typ][1],...ex},B=bau(typ,o);return{k,n,...B,dur:B.dur,an:['staffel',{v:-34,l:32,m:B.marke,w:typ=='v'?20:30}],ger:'staffel',frei:'e',fol:1,vx:-.62,weit:1.1}};
const tech=[T('s','s','Schubtechnik'),T('d','d','Drucktechnik'),T('w','w','Schwungtechnik'),
 T('v','v','Sichtwechsel 4 × 400 m',{L:[1.15,1.30,1.42,1.52,1.60,1.66,1.70,1.74],auf:5,ue:5,vor:2.0,v:6.6,f:4.0,sp:1.62,s0:V0,s1:V1,t1:440,t0:150,u0:.35,z:[['a1c','anv'],['a3b','sigv'],['a5b','uev'],['a7c','wev']]})];
for(const t of tech)if(t.k=='v'){t.ps.st0=t.ps.s0;t.seq[0]='st0';t.dur.st0=0}
ATLAS.add({id:'staffel',name:'Staffellauf',gr:'Lauf',seite:['Annehmende Hand','Annehmende Seite','Gegenseite'],
info:'Entscheidend ist das Tempo des Stabs: Beide Läufer sollen bei der Übergabe möglichst gleich schnell sein. Vorn läuft, wer annimmt, hinten, wer übergibt. Bei beiden sind die arbeitenden Muskeln eingefärbt.',ps:{},start:'ues',dur:{},tech,
ph:{
s0:['Ablaufstellung','Wer annimmt, steht in Schrittstellung am Anfang des Wechselraums und schaut über die Schulter nach hinten auf die Ablaufmarke.',['Vorderes Bein vorspannen|D|i|quad gmax|ham|Bereit für den Abdruck.','Rumpf halten|B|i|ere rect obl||Trotz Blick nach hinten zeigen Füße und Hüfte nach vorn.','Kopf drehen|D|k|trap|trap:G|Nur der Kopf dreht, nicht der ganze Körper.'],['Höchsttempo halten|B|k|gmax ham calf|ilio tib|Bis zur Übergabe nicht langsamer werden.','Stab sicher tragen|G|i|ffl|fex|Am unteren Ende fassen, damit vorn Platz bleibt.']],
abl:['Ablaufen','Sobald der andere Läufer die Marke erreicht, sprintet der Annehmer los. Ab jetzt schaut er nicht mehr zurück.',['Abdruck|D|k|gmax ham quad calf|ilio tib|Voll beschleunigen, nicht zögern.','Kniehub|G|k|ilio quad|gmax ham|Flach nach vorn.','Arme schwingen|B|k|delta deltp|lat pec|Wie beim normalen Start.'],['Höchsttempo halten|B|k|gmax ham calf|ilio tib|Der Abstand wird schnell kleiner.']],
bes:['Beschleunigen im Wechselraum','Beide sprinten, der Abstand schrumpft auf etwa zwei Armlängen. Die Arme schwingen normal weiter.',['Hüftstreckung|G|k|gmax ham|ilio|Jeder Meter Tempo zählt für die Staffel.','Knie stabilisieren|G|e|quad|ham|Kurzer Kontakt.','Kniehub|D|k|ilio quad|gmax ham|Schritt für Schritt aufrichten.'],['Tempo halten|B|k|gmax ham calf|ilio tib|Im Wechselraum lässt die Kraft schon nach.','Rumpf halten|B|i|rect obl ere||Nicht nach vorn fallen.']],
sigs:['Signal, Hand nach hinten','Auf Zuruf streckt sich der Arm nach hinten, knapp unter Schulterhöhe. Die Handfläche zeigt nach hinten, der Daumen ist abgespreizt.',['Arm strecken und halten|D|k|deltp lat tri|delta bic|Lang machen und ruhig stehen lassen.','Hand öffnen|D|k|fex|ffl|Finger gespreizt, das Ziel ist groß.','Beine sprinten weiter|B|k|gmax ham ilio|quad|Nicht langsamer werden und nicht umdrehen.'],['Arm noch schwingen|G|k|delta bic|deltp|Erst zielen, dann schieben.']],
ues:['Übergabe durch Schieben','Der Stab steht senkrecht und wird waagerecht nach vorn in die Hand geschoben. Beide Arme sind lang, das spart Weg.',['Arm ruhig halten|D|i|deltp lat|delta pec|Dem Stab nicht entgegengreifen.','Zugreifen|D|k|ffl|fex|Sofort schließen, wenn der Stab die Hand berührt.','Beine sprinten weiter|B|k|gmax ham calf|ilio tib|Die Übergabe geschieht im Laufen.'],['Arm nach vorn schieben|G|k|delta pec serr tri|deltp lat bic|Gerade in die Handfläche, Blick auf die Hand.','Stab halten|G|i|ffl|fex|Erst loslassen, wenn der andere fest zieht.']],
sigd:['Signal, Handfläche nach oben','Auf Zuruf streckt sich der Arm hoch nach hinten, fast auf Schulterhöhe. Die Handfläche zeigt nach oben.',['Arm hoch nach hinten halten|D|k|deltp lat tri|delta bic|Verlangt eine bewegliche Schulter.','Hand öffnen|D|k|fex|ffl|Flach wie ein Tablett.','Beine sprinten weiter|B|k|gmax ham ilio|quad|Der hohe Arm darf den Lauf nicht stören.'],['Arm noch schwingen|G|k|delta bic|deltp|Den Stab etwas höher führen.']],
ued:['Übergabe von oben','Der Stab wird von oben in die Handfläche gedrückt. Beide Arme sind lang, der Abstand zwischen den Läufern ist hier am größten.',['Arm ruhig halten|D|i|deltp lat|delta pec|Die Hand gibt nicht nach unten nach.','Zugreifen|D|k|ffl|fex|Das vordere Drittel des Stabs fassen.','Beine sprinten weiter|B|k|gmax ham calf|ilio tib|Schrittlänge beibehalten.'],['Arm nach vorn unten drücken|G|k|delta serr tri lat|deltp bic|Kurze, klare Bewegung.','Stab halten|G|i|ffl|fex|Bis der andere sicher zieht.']],
sigw:['Signal, Hand auf Hüfthöhe','Auf Zuruf geht die Hand tief nach hinten. Daumen und Finger bilden ein nach unten offenes V.',['Arm tief nach hinten halten|D|k|deltp lat tri|delta bic|Nah an der natürlichen Armbewegung.','Hand öffnen|D|k|fex|ffl|Das V zeigt zum Boden.','Beine sprinten weiter|B|k|gmax ham ilio|quad|Kaum Störung des Laufs.'],['Arm noch schwingen|G|k|delta bic|deltp|Der Stab kommt gleich von unten.']],
uew:['Übergabe von unten','Der Stab schwingt von unten in das V zwischen Daumen und Zeigefinger. Die Läufer sind dichter beieinander als bei den anderen Techniken.',['Arm ruhig halten|D|i|deltp lat|delta pec|Hand bleibt auf Hüfthöhe.','Zugreifen|D|k|ffl|fex|Nah an der Hand des anderen, damit vorn genug Stab bleibt.','Beine sprinten weiter|B|k|gmax ham calf|ilio tib|Voll weiterlaufen.'],['Arm von unten nach vorn schwingen|G|k|delta bic pec|deltp tri|Aus dem normalen Armschwung.','Stab halten|G|i|ffl|fex|Erst loslassen, wenn der andere zieht.']],
wei:['Weiterlaufen mit Stab','Der Annehmer sprintet weiter, ohne den Stab in die andere Hand zu wechseln. Der andere bleibt in seiner Bahn und läuft locker aus.',['Hüftstreckung|G|k|gmax ham|ilio|Voll weiter beschleunigen.','Stab festhalten|D|i|ffl|fex|Fest, aber die Schulter bleibt locker.','Arme schwingen|B|k|delta deltp|lat pec|Der Stab verändert den Armschwung kaum.'],['Abbremsen|B|e|quad calf|ham tib|Auslaufen in der eigenen Bahn, niemanden behindern.']],
st0:['Warten mit Blick zurück','Beim 4-mal-400-m-Wechsel ist der Ankommende müde. Deshalb schaut der Annehmer die ganze Zeit zurück und passt sein Tempo an.',['Vorderes Bein belasten|D|i|quad gmax|ham|Locker bereitstehen.','Oberkörper aufdrehen|D|k|obl|obl:G|Schulter und Kopf zeigen nach hinten.','Aufrecht stehen|B|i|ere gmax|rect ilio|Hüfte hoch.'],['Ermüdet weiterlaufen|B|k|gmax ham calf|ilio tib|Auf den letzten Metern lang bleiben.','Rumpf halten|B|i|ere rect obl||Nicht nach hinten fallen.']],
anv:['Antraben mit Blick zurück','Der Annehmer läuft langsam an. Das Tempo richtet sich nach dem Ankommenden.',['Abdruck|D|k|gmax calf|ilio tib|Locker, kein voller Start.','Kniehub|G|k|ilio|gmax|Kleine Schritte.','Oberkörper aufgedreht halten|D|i|obl trap|obl:G|Der Blick bleibt am Stab.'],['Ermüdet weiterlaufen|B|k|gmax ham calf|ilio tib|Bis zur Hand durchlaufen.']],
sigv:['Hand ausstrecken','Der Arm geht früh nach hinten, etwa auf Schulterhöhe. Die Hand ist groß und offen.',['Arm halten|D|i|delta deltp|lat pec|Ruhig, damit der andere zielen kann.','Hand öffnen|D|k|fex|ffl|Finger gespreizt, Handfläche nach oben.','Laufen mit Drehung|B|i|obl ere|rect|Die Beine laufen geradeaus.'],['Stab nach vorn führen|G|k|delta serr|deltp|Früh und gut sichtbar.']],
uev:['Übernahme mit Blickkontakt','Der Annehmer nimmt sich den Stab aktiv. Er ist für die sichere Übergabe verantwortlich.',['Stab greifen|D|k|ffl|fex|Zugreifen statt warten.','Arm heranziehen|D|k|lat bic|delta tri|Danach sofort nach vorn drehen.','Abdruck|B|k|gmax ham calf|ilio tib|Mit dem Griff beginnt das volle Tempo.'],['Arm strecken|G|k|delta serr tri|deltp lat|Den Stab senkrecht hinhalten.','Stab halten|G|i|ffl|fex|Bis er herausgezogen wird.']],
wev:['Nach vorn drehen und losrennen','Kopf und Schultern drehen nach vorn, der Annehmer beschleunigt. Der andere verlässt die Bahn erst, wenn sie frei ist.',['Hüftstreckung|G|k|gmax ham|ilio|Zügig auf Renntempo.','Rumpf zurückdrehen|G|k|obl|obl:D|Schulter wieder quer zur Laufrichtung.','Kniehub|D|k|ilio quad|gmax ham|Raumgreifende Schritte.'],['Abbremsen|B|e|quad calf|ham tib|Stehen bleiben ist erlaubt, behindern nicht.']]}});
}
