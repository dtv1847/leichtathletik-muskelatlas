{
// Blockarm: Ellenbogen an den Rippen, lockere Faust vor der Brust
const BA=ATLAS.beuge([-.075,-.14,.175],[.12,-.8,-.55],[-.8,-.1,-.5]);
const{A}=ATLAS,
// Kugel am Hals unter dem Kiefer: Handfläche drückt sie an den Hals, Finger zeigen zum Hals, Daumen zum Schlüsselbein, Ellenbogen zur Seite
H=[.039,.074,.107, .82,-.35,.42, -.4,.32,-.86, -.91,-.07,.4],HD=[.034,.072,.105, .85,-.12,.35, -.4,.42,-.8, -.85,.05,.5],
K={
auf:{b:[-.60,.02,.62,180,38],r:[0,38,0],fd:[-.76,-.03,180,0,0],fg:[-.36,.14,180,.17,55],ad:H,ag:A(.49,.08,-.93,.33)},
gle:{b:[-.30,0,.73,180,46],r:[0,26,0],fd:[-.72,0,180,0,0],fg:[.36,-.12,165,.2,35],ad:H,ag:A(.49,.1,-.85,.5)},
aus:{b:[.19,.0,.66,132,22],r:[38,22,10],fd:[-.08,.09,135,0,12],fg:[.71,-.17,75,0,0],ad:H,ag:A(.47,.3,-.5,.8)},
stre:{b:[.38,-.02,.76,46,0],r:[36,0,-25],fd:[-.02,.09,60,0,38],fg:[.74,-.17,52,0,0],ad:HD,ag:A(.48,.9,.22,.38,.3,-.8,-.5,[0,-.9,.3])},
blo:{b:[.515,-.055,.852,9,-4],r:[24,-4,-14],fd:[.06,.1,25,0,50],fg:[.74,-.17,40,0,0],ad:[-.01,.075,.205,1,.0,-.35,-.2,.9,-.35,-.12,.35,.93],ag:BA,fa:[.1,.95]},
sto:{b:[.535,-.06,.872,4,-2],r:[-20,-2,8],fd:[.14,.1,12,0,60],fg:[.74,-.17,40,0,4],ad:[.06,.33,.395,.95,-.3,-.2,-.3,.86,.42,.02,-.42,.9],ag:BA,fa:[.1,.95]},
abf:{b:[.62,-.02,.72,-46,20],r:[-22,22,10],fd:[.72,.04,-34,0,0],fg:[-.02,-.16,-25,.38,62],ad:A(.48,-.1,-.12,.95,.9,.1,-.2,[.45,-.85,-.1]),ag:A(.44,.8,-.35,-.42,.2,-.7,-.7)},
ans:{b:[-.70,-.03,.74,184,14],r:[36,10,0],fd:[-.77,-.27,190,0,18],fg:[-.77,.27,172,0,0],ad:H,ag:A(.43,0,-.25,.95,.8,-.5,0,[-.3,-.9,-.2])},
an2:{b:[-.71,.12,.735,108,12],r:[24,8,-6],fd:[-1.10,.16,112,.14,12],fg:[-.77,.25,96,0,22],ad:H,ag:A(.46,.4,-.12,.85,.6,-.7,-.2,[-.2,-.95,-.1])},
ein:{b:[-.67,.2,.74,32,10],r:[14,6,-10],fd:[-.42,.74,18,.3,20],fg:[-.77,.24,30,0,28],ad:H,ag:A(.48,.75,-.02,.65,.4,-.8,-.3,[-.1,-.95,.1])},
flu:{b:[-.33,.08,.85,-62,8],r:[24,8,0],fd:[-.06,.03,-85,.16,10],fg:[-.62,.22,-30,.07,55],ad:H,ag:A(.42,.4,-.3,.85,.7,-.6,-.2,[-.4,-.85,-.1])},
flb:{b:[-.12,.08,.80,-118,12],r:[33,11,0],fd:[-.03,.04,-124,.05,16],fg:[-.36,.42,-96,.20,34],ad:H,ag:A(.41,.2,-.35,.9,.75,-.55,-.15,[-.45,-.8,-.15])},
mit:{b:[.06,.07,.72,-172,15],r:[40,14,0],fd:[-.01,.05,-165,0,24],fg:[.14,.42,-176,.20,28],ad:H,ag:A(.40,.05,-.4,.9,.8,-.5,-.1,[-.5,-.8,-.2])},
mi2:{b:[.20,.05,.725,-240,9],r:[41,8,-12],fd:[.02,.07,-232,0,30],fg:[.55,.17,-250,.10,14],ad:H,ag:A(.44,.5,-.1,.7,.6,-.7,-.3,[-.3,-.85,.05])},
st2:{b:[.36,-.02,.77,-314,0],r:[38,0,-25],fd:[.05,.08,-300,0,38],fg:[.74,-.17,-308,0,0],ad:HD,ag:A(.48,.9,.22,.38,.3,-.8,-.5,[0,-.9,.3])}};
// Beim Drehstoß hat sich der Körper bis zum Ausstoß einmal mehr gedreht
const um=p=>({...p,b:p.b.map((v,i)=>i==3?v-360:v),fd:p.fd.map((v,i)=>i==2?v-360:v),fg:p.fg.map((v,i)=>i==2?v-360:v)});
for(const k in K)K[k].fa??=k=='abf'?[.25,.25]:[.1,.3];ATLAS.kugelHaltung=K;ATLAS.um=um;
const g={an:['stoss'],ger:'kugel',rel:'sto',blo:'blo',wi:38};
ATLAS.add({id:'kugel',name:'Kugelstoßen',gr:'Wurf und Stoß',seite:['Stoßarm','Stoßseite','Gegenseite'],
info:'Die Kraft kommt aus den Beinen, der Block der Gegenseite lenkt sie in die Kugel. Fast alles läuft über eine Körperseite.',ps:K,
dur:{stre:900,an2:430,ein:430,flb:330,mit:330,mi2:330,st2:380,blo:480,sto:380},start:'blo',
tech:[{k:'gl',n:'Angleiten',seq:['auf','gle','aus','stre','blo','sto','abf'],...g},{k:'dr',n:'Drehstoß',seq:['ans','_an2','ein','flu','_flb','mit','_mi2','st2','blo','sto','abf'],ps:{blo:um(K.blo),sto:um(K.sto),abf:um(K.abf)},...g}],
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

}});
}
