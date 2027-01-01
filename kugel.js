{
// Blockarm: Der Ellenbogen zieht nach hinten unten an die Rippen, die Hand kommt auf kurzem Weg vor die untere Brust und steigt nie über die Schulter
const BA=ATLAS.beuge([-.035,-.235,.185],[.22,-.55,-.8],[-.9,-.25,-.1]);
const{A}=ATLAS,
// Fuß nach Ballenort und wirklicher Richtung (Umkehr von compile, der Fuß zeigt von Natur aus 4° nach außen)
fu=(s,X,Z,ri,h=0,p=0)=>{const o=s=='D'?1:-1,t=ri-4*o,c=Math.cos(t*Math.PI/180),n=Math.sin(t*Math.PI/180);return[X-.11*c+.025*o*n,Z-.11*n-.025*o*c,t,h,p]},
// Ballenorte: Druckbein in der Ringmitte, Stemmbein am Balken, Beginn des Drehstoßes
M=[-.08,.13],V=[.80,-.13],L0=[-.76,.31],
// Kugel am Hals unter dem Kiefer: Handfläche drückt sie an den Hals, Finger zeigen zum Hals, Daumen zum Schlüsselbein, Ellenbogen zur Seite
H=[.039,.074,.107, .82,-.35,.42, -.4,.32,-.86, -.91,-.07,.4],HD=[.036,.046,.108, .85,-.12,.35, -.4,.42,-.8, -.85,.05,.5],
K={
auf:{b:[-.62,.02,.665,180,41],r:[0,38,0],fd:[-.76,-.03,180,0,0],fg:[-.36,.14,180,.17,55],ad:H,ag:A(.50,.06,-.40,.92)},
gle:{b:[-.30,0,.73,180,46],r:[0,26,0],fd:[-.72,0,180,0,0],fg:[.36,-.12,165,.2,35],ad:H,ag:A(.49,.1,-.52,.85)},
aus:{b:[.18,.0,.725,112,30],r:[50,25,0],fd:fu('D',...M,132,0,12),fg:fu('G',...V,64),ad:H,ag:A(.47,.3,-.5,.8)},
stre:{b:[.30,-.02,.762,46,-2],r:[36,-4,-25],fd:fu('D',...M,56,0,38),fg:fu('G',...V,48),ad:HD,ag:A(.495,.86,-.10,.50,.25,-.45,-.85,[-.1,-.97,.1])},
blo:{zieh:'D',b:[.425,-.05,.825,9,-5],r:[24,-5,-14],fd:fu('D',.08,.13,22,0,52),fg:fu('G',...V,38),ad:[-.01,.075,.205,1,.0,-.35,-.2,.9,-.35,-.12,.35,.93],ag:BA,fa:[.1,.95]},
sto:{zieh:'D',b:[.495,-.055,.868,4,-3],r:[-20,-3,8],fd:fu('D',.175,.12,8,0,62),fg:fu('G',...V,33,0,4),ad:[.06,.332,.397,.95,-.3,-.2,-.3,.86,.42,.02,-.42,.9],ag:BA,fa:[.1,.95]},
abf:{b:[.62,-.02,.72,-46,20],r:[-22,22,10],fd:[.72,.04,-34,0,0],fg:[-.06,-.16,-25,.32,84,[.6,-.45,-.45]],ad:A(.48,-.1,-.12,.95,.9,.1,-.2,[.45,-.85,-.1]),ag:A(.45,.62,-.66,-.30,.3,-.5,-.8)},
ans:{b:[-.70,-.03,.74,184,14],r:[36,10,0],fd:[-.77,-.27,190,0,18],fg:fu('G',...L0,174),ad:H,ag:A(.43,0,-.25,.95,.8,-.5,0,[-.3,-.9,-.2])},
an2:{b:[-.71,.12,.735,108,12],r:[24,8,-6],fd:[-1.10,.16,112,.14,12],fg:fu('G',...L0,98,0,22),ad:H,ag:A(.46,.4,-.12,.85,.6,-.7,-.2,[-.2,-.95,-.1])},
ein:{b:[-.67,.2,.74,32,10],r:[14,6,-10],fd:[-.42,.74,18,.3,20],fg:fu('G',...L0,32,0,28),ad:H,ag:A(.48,.75,-.02,.65,.4,-.8,-.3,[-.1,-.95,.1])},
flu:{b:[-.33,.08,.85,-62,8],r:[24,8,0],fd:[-.06,.03,-85,.16,10],fg:[-.62,.22,-30,.07,55],ad:H,ag:A(.42,.4,-.3,.85,.7,-.6,-.2,[-.4,-.85,-.1])},
flb:{b:[-.12,.08,.80,-118,12],r:[33,11,0],fd:[-.03,.04,-124,.05,16],fg:[-.36,.42,-96,.20,34],ad:H,ag:A(.41,.2,-.35,.9,.75,-.55,-.15,[-.45,-.8,-.15])},
mit:{b:[.06,.07,.72,-172,15],r:[40,14,0],fd:fu('D',...M,-165,0,24),fg:[.14,.42,-176,.20,28],ad:H,ag:A(.40,.05,-.4,.9,.8,-.5,-.1,[-.5,-.8,-.2])},
mi2:{b:[.20,.05,.725,-240,9],r:[41,8,-12],fd:fu('D',...M,-234,0,30),fg:[.55,.17,-250,.10,14],ad:H,ag:A(.44,.5,-.1,.7,.6,-.7,-.3,[-.3,-.85,.05])},
st2:{b:[.29,-.02,.765,-314,-2],r:[38,-4,-25],fd:fu('D',...M,-304,0,38),fg:fu('G',...V,-312),ad:HD,ag:A(.495,.86,-.10,.50,.25,-.45,-.85,[-.1,-.97,.1])}};
// Beidhändig vor dem Körper: Ort der Handgelenke (oben, vorn von der Schulter aus), Handflächen seitlich an der Kugel
const ZH=(y,z,pa=[-1,-.15,.05])=>{const k=.498/Math.hypot(y,z);return ATLAS.beuge([-.112,y*k,z*k],[.8,-.1,-.5],pa)},zh=(y,z)=>{const a=ZH(y,z);return{ad:a,ag:a}},fz=(x,w,g=0,h=0,p=0)=>({fd:[x,w,14,h,p],fg:[x-g,-w,-14,h,p]}),rz=(x,w,g=0,h=0,p=0)=>({fd:[x,-w,194,h,p],fg:[x+g,w,166,h,p]});
Object.assign(K,{
// Standstoß aus der Stoßauslage
sta:{b:[.27,0,.80,112,6],r:[22,8,0],fd:fu('D',...M,118),fg:fu('G',...V,66),ad:H,ag:A(.47,.45,-.25,.85)},
stt:{b:[.14,0,.71,116,29],r:[50,22,0],fd:fu('D',...M,126,0,8),fg:fu('G',...V,68,0,8),ad:H,ag:A(.47,.3,-.5,.8)},
sts:{zieh:'D',b:[.54,-.05,.85,-10,5],r:[-26,6,10],fd:fu('D',.26,.12,-4,0,62),fg:fu('G',...V,24),ad:A(.47,.05,.1,1,.9,.1,-.2,[.3,-.9,-.1]),ag:A(.42,.55,-.75,-.1,.2,-.7,-.7)},
// Nachstellschritt
ws1:{b:[-.74,0,.83,108,7],r:[14,8,0],fd:fu('D',-.88,.14,112),fg:[-.42,-.10,88,0,26],ad:H,ag:A(.47,.4,-.2,.88)},
ws2:{b:[-.36,0,.79,116,11],r:[20,12,0],fd:fu('D',-.88,.14,110,0,52),fg:fu('G',-.14,-.05,98),ad:H,ag:A(.47,.35,-.35,.85)},
ws3:{b:[-.06,0,.76,126,17],r:[30,17,6],fd:[-.25,.16,134,.08,14],fg:fu('G',-.14,-.05,98,0,54),ad:H,ag:A(.47,.3,-.45,.82)},
// Schocken vorwärts
sv1:{b:[.02,0,.885,0,6],r:[0,2,0,6],...fz(-.02,.17),...zh(-.45,.17)},
sv2:{b:[-.27,0,.57,0,44],r:[0,12,0,-22],...fz(-.02,.21),...zh(-.42,.22)},
sv3:{b:[-.03,0,.80,0,20],r:[0,4,0,-8],...fz(-.02,.21,0,0,12),...zh(-.38,.31)},
sv3b:{b:[.06,0,.90,0,11],r:[0,0,0,-9],...fz(-.02,.21,0,0,32),...zh(-.05,.475)},
sv4:{b:[.15,0,.972,0,3],r:[0,-4,0,-10],...fz(-.02,.20,0,0,56),...zh(.25,.415)},
sv4b:{b:[.32,0,1.04,0,6],r:[0,0,0,0],...fz(.12,.18,.06,.10,40),...zh(.30,.36)},
sv5:{b:[.66,0,.80,0,20],r:[0,8,0,0],fd:[.70,.15,8,0,0],fg:[.36,-.15,-6,0,30],ad:ATLAS.arm(50,30,18),ag:ATLAS.arm(38,34,18)},
// Schocken rückwärts, der Rücken zeigt in Wurfrichtung
sr1:{b:[-.02,0,.885,180,6],r:[0,2,0,6],...rz(.02,.17),...zh(-.45,.17)},
sr2:{b:[.27,0,.57,180,44],r:[0,12,0,-16],...rz(.02,.21),...zh(-.42,.22)},
sr3:{b:[.05,0,.80,180,16],r:[0,2,0,-6],...rz(.02,.21,0,0,10),...zh(-.38,.31)},
sr3b:{b:[.06,0,.90,180,4],r:[0,-6,0,-8],...rz(.02,.21,0,0,30),...zh(.0,.478)},
sr4:{b:[.06,0,.97,180,-13],r:[0,-17,0,-16],...rz(.02,.20,0,0,54),...zh(.475,.06)},
sr4b:{b:[.34,0,1.03,180,-8],r:[0,-6,0,-6],...rz(.16,.18,.06,.10,40),...zh(.44,.18)},
sr5:{b:[.66,0,.81,180,15],r:[0,6,0,2],fd:[.66,-.16,190,0,0],fg:[.92,.16,172,0,24],ad:ATLAS.arm(75,30,18),ag:ATLAS.arm(65,34,18)}});
// Beim Drehstoß hat sich der Körper bis zum Ausstoß einmal mehr gedreht
const um=p=>({...p,b:p.b.map((v,i)=>i==3?v-360:v),fd:p.fd.map((v,i)=>i==2?v-360:v),fg:p.fg.map((v,i)=>i==2?v-360:v)});
for(const k in K)K[k].fa??=k=='abf'?[.25,.25]:[.1,.3];ATLAS.kugelHaltung={...K};ATLAS.um=um;
// Solange die Kugel am Hals liegt, ist das Kinn etwas angehoben, damit sie unter dem Kiefer Platz hat
for(const k in K){const p=K[k];if(p.ad==H||p.ad==HD)K[k]={...p,r:[p.r[0],p.r[1],(p.r[2]||0)-7,-(p.b[4]+p.r[1])*.62-13]}}
const g={an:['stoss'],ger:'kugel',rel:'sto',blo:'blo',wi:38,v:[10.2,8]};
ATLAS.add({id:'kugel',name:'Kugelstoßen',gr:'Wurf und Stoß',seite:['Stoßarm','Stoßseite','Gegenseite'],
info:'Die Kraft kommt aus den Beinen, der Block der Gegenseite lenkt sie in die Kugel. Fast alles läuft über eine Körperseite.',ps:K,
dur:{ws2:380,ws3:200,sv2:700,sv3:240,sv3b:85,sv4:50,sv4b:110,sv5:300,sr2:700,sr3:240,sr3b:95,sr4:60,sr4b:120,sr5:300,gle:450,aus:270,stre:125,an2:250,ein:250,flu:420,flb:50,mit:45,mi2:100,st2:95,blo:100,sto:85,abf:300},start:'blo',
tech:[{k:'gl',n:'Angleiten',seq:['auf','gle','aus','stre','blo','sto','abf'],...g},{k:'dr',n:'Drehstoß',seq:['ans','_an2','ein','flu','_flb','mit','_mi2','st2','blo','sto','abf'],ps:{blo:um(K.blo),sto:um(K.sto),abf:um(K.abf)},...g},
{k:'so',n:'Standstoß',seq:['sta','stt','stre','blo','sto','sts'],...g,dur:{stt:900,stre:380,blo:120,sto:95,sts:380}},{k:'ns',n:'Nachstellschritt',seq:['ws1','ws2','_ws3','aus','stre','blo','sto','abf'],...g},
{k:'sv',n:'Schocken vorwärts',seq:['sv1','sv2','sv3','_sv3b','sv4','_sv4b','sv5'],seite:['Körperseite','Körperseite','Körperseite'],an:['wurf'],ger:'kugel',zwei:1,rel:'sv4',flug:[['sv4','sv5']],v:[7.4,8.2]},
{k:'sr',n:'Schocken rückwärts',seq:['sr1','sr2','sr3','_sr3b','sr4','_sr4b','sr5'],seite:['Körperseite','Körperseite','Körperseite'],an:['wurf'],ger:'kugel',zwei:1,rel:'sr4',flug:[['sr4','sr5']],v:[7.0,8.6]}],
ph:{auf:['Auftakt','Auf dem Druckbein beugen, der Rücken zeigt in Stoßrichtung.',[
 'Kniestreckung|D|e|quad|ham|Der Quadrizeps bremst das Absenken und spannt sich vor.',
 'Hüftstreckung|D|e|gmax ham|ilio|Das Gesäß kontrolliert die Beugung der Hüfte.',
 'Rumpf halten|B|i|ere|rect|Der Rücken bleibt trotz Vorneigung stabil.']],
gle:['Angleiten','Das Schwungbein stößt flach zum Balken, das Druckbein drückt ab.',[
 'Schwungbein strecken|G|k|gmax ham quad|ilio|Hüfte und Knie strecken sich zusammen. Das Bein treibt nach hinten, nicht nach oben.',
 'Kniestreckung|D|k|quad|ham|Der Abdruck geht über die Ferse flach nach hinten.',
 'Druckbein unterziehen|D|k|ilio tib|gmax calf|Nach dem Abdruck kommt der Fuß schnell unter den Körper.',
 'Rumpf halten|B|i|ere|rect|Der Oberkörper bleibt tief und geschlossen.']],
aus:['Stoßauslage','Beide Füße stehen. Die Hüfte ist voraus, die Schulter noch zurück.',[
 'Kniestreckung|D|e|quad|ham|Das Druckbein fängt die Landung ab, ohne einzuknicken.',
 'Becken stabilisieren|D|i|gmed|add|Das Knie bleibt über dem Fuß.',
 'Rumpf vorspannen|B|e|obl|ere|Die Verwringung zwischen Hüfte und Schulter dehnt die schrägen Bauchmuskeln vor.']],
stre:['Dreh-Streck-Bewegung','Das Druckbein dreht und streckt, das Stemmbein blockt.',[
 'Hüftstreckung|D|k|gmax ham|ilio|Die Hüfte läuft der Schulter voraus.',
 'Kniestreckung|D|k|quad|ham|Drehen und Strecken gehören zusammen.',
 'Fußstreckung|D|k|calf|tib|Der Fuß dreht auf dem Ballen mit.',
 'Kniestreckung|G|i|quad|ham|Das Stemmbein hält dagegen und leitet die Kraft nach oben.',
 'Rumpfdrehung in Stoßrichtung|D|k|obl|obl:G|Der äußere Schräge der Stoßseite arbeitet mit dem inneren der Gegenseite.']],
blo:['Block','Die Stemmseite stoppt abrupt. Hüfte und Gegenschulter bremsen, die Stoßseite dreht um diese feste Achse weiter und beschleunigt die Kugel in Flugrichtung.',[
 'Stemmbein sperren|G|i|quad gmax|ilio|Das fast gestreckte Bein hält dem Schwung stand und lenkt ihn nach oben. Gibt das Knie nach, geht Energie verloren.',
 'Gegenarm anziehen|G|k|lat bic|delta|Der Ellenbogen geht an die Rippen, die lockere Faust vor die Brust. Dort bleibt der Arm stehen und stoppt die Gegenschulter.',
 'Rumpfdrehung bremsen|G|e|obl|obl:D|Hier leistet der Gegenspieler der Stoßdrehung die Hauptarbeit.',
 'Becken festhalten|G|i|add gmed||Innen- und Außenseite der Hüfte spannen gemeinsam an, damit das Becken nicht weiterdreht.',
 'Hüftstreckung|D|k|gmax ham|ilio|Die Stoßseite schiebt weiter gegen die feste Gegenseite.']],
sto:['Ausstoß','Hüfte und Gegenseite stehen, nur der Stoßarm schlägt noch durch. Der Ellenbogen bleibt hoch, die Handfläche hinter der Kugel, die Finger drücken nach.',[
 'Arm nach vorn oben|D|k|pec delta|lat deltp|Der Ellenbogen bleibt seitlich hoch und hinter der Kugel, er fällt nicht ab.',
 'Ellenbogenstreckung|D|k|tri|bic|Der Bizeps muss rechtzeitig loslassen und danach bremsen.',
 'Schulterblatt nach vorn|D|k|serr|trap|Der Sägemuskel verlängert den Stoßweg.',
 'Handgelenk nachdrücken|D|k|ffl|fex|Die Finger sind der letzte Kontakt zur Kugel.',
 'Block halten|G|i|quad gmax|ilio|Stemmbein und Gegenarm bleiben fest, bis die Kugel die Hand verlässt.',
 'Fußstreckung|D|k|calf|tib|Das Druckbein streckt sich bis in die Zehen.']],
abf:['Abfangen','Umspringen und den Schwung vor dem Balken stoppen.',[
 'Arm abbremsen|D|e|infra deltp trap bic|pec delta tri|Rollentausch: Wer beim Ausstoß Gegenspieler war, leistet jetzt die Hauptarbeit.',
 'Kniestreckung|D|e|quad|ham|Das Landebein bremst den Körper.',
 'Becken stabilisieren|D|i|gmed|add|Verhindert das Kippen über den Balken.',
 'Rumpf halten|B|i|ere rect||Vorder- und Rückseite spannen gemeinsam an.']],
ans:['Anschwung','Gewicht verlagern und den Rumpf gegen die Stoßrichtung aufdrehen.',[
 'Rumpf aufdrehen|G|k|obl|obl:D|Hier dreht der Rumpf gegen die spätere Stoßrichtung.',
 'Kniestreckung|B|i|quad|ham|Die Knie bleiben während des Anschwungs gebeugt.',
 'Rumpf halten|B|i|ere|rect|Der Oberkörper bleibt ruhig über den Beinen.']],
ein:['Eindrehen','Drehung auf dem Bein der Gegenseite, das andere Bein schwingt weit.',[
 'Kniestreckung|G|i|quad|ham|Das Drehbein bleibt gebeugt und trägt das ganze Gewicht.',
 'Fußstreckung|G|i|calf|tib|Gedreht wird auf dem Ballen.',
 'Becken stabilisieren|G|i|gmed|add|Einbeinstand unter Drehung, hier entscheidet die Hüfte.',
 'Schwungbein führen|D|k|ilio add|gmax gmed|Das Bein schwingt weit und flach um den Körper.']],
flu:['Umsprung zur Ringmitte','Kurzer Abdruck, fast ohne Höhe, die Hüfte dreht voraus.',[
 'Hüftstreckung|G|k|gmax ham|ilio|Der Abdruck geht nach vorn in die Ringmitte.',
 'Fußstreckung|G|k|calf|tib|Kurz und flach statt hoch.',
 'Schwungknie heben|D|k|ilio|gmax|Das Knie führt in Stoßrichtung.',
 'Rumpf geschlossen halten|B|i|rect obl|ere|Die Schulter bleibt hinter der Hüfte zurück.']],
mit:['Landung und Weiterdrehen','Auf dem Ballen landen und ohne Pause weiterdrehen.',[
 'Kniestreckung|D|e|quad|ham|Das Landebein fängt ab und dreht gleichzeitig.',
 'Fußstreckung|D|i|calf|tib|Die Ferse berührt den Boden nicht.',
 'Becken stabilisieren|D|i|gmed|add|Hoher Anspruch: Landung und Drehung auf einem Bein.',
 'Rumpf vorspannen|B|e|obl|ere|Je länger die Schulter zurückbleibt, desto länger der Beschleunigungsweg.']],
st2:['Dreh-Streck-Bewegung','Engere Fußstellung als beim Angleiten, die Drehung geht in die Streckung über.',[
 'Hüftstreckung|D|k|gmax ham|ilio|Die Hüfte läuft der Schulter voraus.',
 'Kniestreckung|D|k|quad|ham|Drehen und Strecken gehören zusammen.',
 'Fußstreckung|D|k|calf|tib|Der Fuß dreht auf dem Ballen mit.',
 'Kniestreckung|G|i|quad|ham|Das Stemmbein hält dagegen und leitet die Kraft nach oben.',
 'Rumpfdrehung in Stoßrichtung|D|k|obl|obl:G|Der äußere Schräge der Stoßseite arbeitet mit dem inneren der Gegenseite.']],

sta:['Aufstellung zum Standstoß','Seitlicher Stand in der Stoßauslage. Das Druckbein steht in der Ringmitte, das Stemmbein vorn am Balken. Der Anlauf fehlt, die Beine müssen die Kugel allein beschleunigen.',[
 'Kniestreckung|D|i|quad|ham|Das Druckbein trägt den größeren Teil des Gewichts.',
 'Kugel am Hals halten|D|i|delta tri|lat bic|Der Ellenbogen zeigt zur Seite.',
 'Rumpf halten|B|i|ere rect||Aufrecht und ruhig.']],
stt:['Tief gehen und aufdrehen','Das Druckbein beugt sich, die Schulter dreht weiter von der Stoßrichtung weg als die Hüfte.',[
 'Kniestreckung|D|e|quad|ham|Der Quadrizeps bremst das Absenken und spannt sich vor.',
 'Hüftstreckung|D|e|gmax ham|ilio|Die Hüfte geht zurück, das Knie bleibt über dem Fuß.',
 'Rumpf vorspannen|B|e|obl|ere|Hüfte und Schulter verdrehen sich gegeneinander.']],
sts:['Stützen nach dem Stoß','Die Füße bleiben stehen. Der Körper bremst über dem festen Stemmbein.',[
 'Arm abbremsen|D|e|infra deltp trap bic|pec delta tri|Wer beim Ausstoß Gegenspieler war, leistet jetzt die Hauptarbeit.',
 'Stemmbein halten|G|i|quad gmax gmed|ham add|Fängt den Schwung ohne Umsprung ab.',
 'Drehung stoppen|G|e|obl|obl:D|Der Rumpf bremst die Restdrehung.']],
ws1:['Aufstellung zum Nachstellschritt','Seitlicher Stand hinten im Ring. Das Gewicht ruht auf dem Druckbein, der andere Fuß tippt leicht auf.',[
 'Kniestreckung|D|i|quad gmax|ham ilio|Das Bein ist leicht gebeugt und bereit zum Abdruck.',
 'Kugel am Hals halten|D|i|delta tri|lat bic|Die Kugel bleibt bis zum Ausstoß dort.',
 'Rumpf halten|B|i|ere rect||Die Schulter bleibt geschlossen.']],
ws2:['Erster Schritt','Das Bein der Gegenseite setzt flach in Stoßrichtung auf. Danach zieht das Druckbein schnell unter den Körper nach.',[
 'Abdruck|D|k|gmax quad calf|ilio ham tib|Flach zur Ringmitte, nicht nach oben.',
 'Schritt führen|G|k|gmed ilio|add gmax|Seitlich öffnen, Fuß flach setzen.',
 'Druckbein nachziehen|D|k|add ilio|gmed gmax|Der Fuß überholt den Oberkörper.',
 'Schulter zurückhalten|B|e|obl|ere|Die Kugel bleibt hinter dem Druckbein.']],
sv1:['Ausgangsstellung','Stand etwas breiter als die Hüfte. Beide Hände halten die Kugel seitlich, die Arme hängen lang vor dem Körper.',[
 'Kugel halten|B|i|ffl pec|fex deltp|Die Hände drücken von beiden Seiten, die Finger zeigen nach unten.',
 'Schultern tief halten|B|i|trap lat|delta|Die Arme bleiben lang und locker.',
 'Rumpf halten|B|i|ere rect||Der Rücken ist gerade.']],
sv2:['Ausholen zwischen die Beine','Hüfte zurück, Knie beugen. Die Kugel schwingt zwischen die Knie, der Rücken bleibt gerade.',[
 'Hüfte beugen und bremsen|B|e|gmax ham|ilio|Hier entsteht die Vorspannung für den Wurf.',
 'Kniestreckung|B|e|quad|ham|Die Knie bleiben über den Füßen.',
 'Rücken gerade halten|B|i|ere|rect|Ein runder Rücken überträgt die Kraft schlechter und belastet die Lendenwirbel.']],
sv3:['Beine strecken','Zuerst strecken Hüfte und Knie. Die Arme bleiben lang und werden mitgenommen.',[
 'Hüftstreckung|B|k|gmax ham|ilio|Die Hüfte schiebt nach vorn oben.',
 'Kniestreckung|B|k|quad|ham|Hüfte und Knie strecken sich gemeinsam.',
 'Rumpf aufrichten|B|k|ere|rect|Folgt der Hüfte.',
 'Arme lang lassen|B|i|ffl trap|fex|Noch nicht ziehen.']],
sv4:['Abwurf nach vorn oben','Hüfte, Knie und Füße sind gestreckt. Die langen Arme schwingen nach vorn oben, die Hände lösen sich etwa auf Kopfhöhe.',[
 'Fußstreckung|B|k|calf|tib|Letzter Schub bis in die Zehen.',
 'Hüfte und Knie strecken|B|k|gmax quad|ilio ham|Der ganze Körper steht hinter der Kugel.',
 'Arme nach vorn oben schwingen|B|k|delta pec serr|lat deltp|Sie geben die Richtung, die Kraft kommt aus den Beinen.']],
sv5:['Landen und nachgehen','Der Schwung zieht den Körper nach vorn. Ein bis zwei Schritte fangen ihn ab.',[
 'Landung abfangen|D|e|quad gmax|ham|Weich in Knie und Hüfte.',
 'Fuß stabilisieren|D|e|calf|tib|Mit dem ganzen Fuß landen.',
 'Rumpf halten|B|i|rect obl ere||Nicht nach vorn einknicken.']],
sr1:['Ausgangsstellung rückwärts','Der Rücken zeigt in Wurfrichtung. Beide Hände halten die Kugel seitlich, die Arme hängen lang.',[
 'Kugel halten|B|i|ffl pec|fex deltp|Die Hände drücken von beiden Seiten.',
 'Schultern tief halten|B|i|trap lat|delta|Die Arme bleiben lang.',
 'Rumpf halten|B|i|ere rect||Vor dem Wurf prüfen, ob hinten alles frei ist.']],
sr2:['Tief gehen','Hüfte zurück, Knie beugen, die Kugel schwingt zwischen die Knie. Der Blick bleibt schräg vor dem Körper.',[
 'Hüfte beugen und bremsen|B|e|gmax ham|ilio|Spannt die ganze Körperrückseite vor.',
 'Kniestreckung|B|e|quad|ham|Die Fersen bleiben am Boden.',
 'Rücken gerade halten|B|i|ere|rect|Brust raus, nicht rund werden.']],
sr3:['Explosive Streckung','Hüfte und Knie strecken sich schnell. Die Arme bleiben lang, die Kugel steigt in einem weiten Bogen vor dem Körper.',[
 'Hüftstreckung|B|k|gmax ham|ilio|Der stärkste Antrieb dieser Übung.',
 'Kniestreckung|B|k|quad|ham|Gleichzeitig mit der Hüfte.',
 'Rumpf strecken|B|k|ere trap|rect|Die Schultern folgen der Hüfte.']],
sr4:['Abwurf über den Kopf','Der Körper ist ganz gestreckt und leicht nach hinten geneigt. Die langen Arme schwingen über den Kopf.',[
 'Fußstreckung|B|k|calf|tib|Bis in die Zehen, oft hebt der Körper danach ab.',
 'Hüfte ganz strecken|B|k|gmax|ilio|Die Streckung kommt aus der Hüfte, nicht aus dem Hohlkreuz.',
 'Arme über den Kopf schwingen|B|k|delta trap serr|lat pec|Lang lassen, nicht im Ellenbogen beugen.',
 'Bauch bremst die Überstreckung|B|e|rect obl|ere|Schützt die Lendenwirbelsäule.']],
sr5:['Landen und abfangen','Der Körper geht mit dem Schwung ein bis zwei Schritte rückwärts mit.',[
 'Landung abfangen|D|e|quad gmax|ham|Weich in Knie und Hüfte.',
 'Fuß stabilisieren|D|e|calf|tib|Zuerst der Ballen, dann die Ferse.',
 'Rumpf aufrichten|B|k|rect obl|ere|Holt den Oberkörper aus der Rücklage.']]
}});
}
