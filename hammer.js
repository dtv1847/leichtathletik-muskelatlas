{
const{arm,A}=ATLAS,hi=(u=-.2,v=.44,o=-.15)=>[o,u,v,.6,-.75,0,-.15,u*.6,1,-.1,-1,-.1],a=x=>({ad:hi(...x),ag:hi(...x)}),
// Seilrichtung: Azimut des Hammers (0° hinten im Kreis, 180° Wurfrichtung) und Höhenanteil
se=(az,y)=>{const q=Math.sqrt(1-y*y),g=az*Math.PI/180;return[-Math.cos(g)*q,y,Math.sin(g)*q]};
// Eine Drehung: a tiefster Punkt, b Lösen des Schwungfußes, e Aufstieg, c höchster Punkt, m Abstieg, d Landung des Schwungfußes, l Beidbeinstütz
// Verwringung, Azimute und Zeiten nach Ostrowskyj (Würfe von 77,5 bis 82,6 m): Lösen 76°/14°, höchster Punkt 177°/21°, Landung 247°/33°
const dreh=(i,x,d,t)=>{const w=-360*i,L=[-.05-t*.01,.03*i];return{
a:{b:[x+.07+L[1],0,.72-.012*i,178+w,3],r:[12,4,0],fd:[x,-.21,190+w,0,0],fg:[x,.21,181+w,0,0],...a([-.24,.44]),im:se(350,-.62)},
b:{b:[x+.02,.06-L[1],.73-.01*i,88+w,-3],r:[14,4,0],fd:[x-.03,-.33,112+w,.0,46],fg:[x+.05,.25,84+w,0,-15],...a([-.08,.493]),im:se(71,-.05)},
e:{b:[x+.02-.5*L[1],.12,.742-.01*i,42+w,-4],r:[17,3,0],fd:[x-.24,.17,60+w,.13,34],fg:[x+.08,.232,38+w,0,-12],...a([-.02,.497]),im:se(117,.2)},
c:{b:[x+.03-L[1],.17,.75-.01*i,-4+w,-5],r:[21,2,0],fd:[x-.03,.50,12+w,.15,36],fg:[x+.09,.21,2+w,0,0],...a([.03,.498]),im:se(162,.36)},
m:{b:[x+.05,.18,.742-.011*i,-50+w,-4],r:[27,2,0],fd:[x+.40,.33,-34+w,.12,28],fg:[x+.13,.25,-44+w,0,8],...a([-.01,.497]),im:se(203,.31)},
d:{b:[x+.10,.17+L[1],.73-.012*i,-92+w,-2],r:[33,3,0],fd:[x+d-.123,-.106,-98+w,0,24],fg:[x+.18,.29,-90+w,0,18],...a([-.08,.493]),im:se(245,.08)},
l:{b:[x+.23,.10+L[1],.722-.012*i,-138+w,0],r:[25,4,0],fd:[x+d-.042,-.167,-134+w,0,20],fg:[x+.245,.25,-137+w,0,12],...a([-.17,.475]),im:se(294,-.28)}}};
const satz=(n,d)=>{const o={},x0=-.80;for(let i=0;i<n;i++){const t=dreh(i,x0+i*d,d,i);for(const k in t)o[k+(i+1)]=t[k]}const x=x0+n*d,w=-360*n;
 o.end={b:[x+.08,0,.69,176+w,6],r:[15,6,0],fd:[x,-.20,186+w,0,6],fg:[x,.21,177+w,0,0],...a([-.27,.42]),im:se(342,-.58)};
 o.en2={b:[x+.05,.02,.775,140+w,-1],r:[9,-1,-3],fd:[x-.012,-.245,150+w,0,30],fg:[x+.03,.23,126+w,0,0],...a([-.02,.497]),im:se(33,-.28)};
 o.abw={b:[x+.03,.04,.86,102+w,-9],r:[2,-10,-8,-6],fd:[x-.03,-.30,112+w,0,48],fg:[x+.055,.245,72+w,0,0],ad:hi(.27,.40,-.27),ag:hi(.27,.40,-.03),im:se(94,.32)};
 o.au1={b:[x+.03,.12,.83,68+w,-2],r:[-12,-5,-5],fd:[x-.24,.15,84+w,.13,34],fg:[x+.025,.26,50+w,0,10],ad:arm(110,30,18),ag:arm(125,30,18),fa:[.25,.25],im:[.1,.3,.9]};
 o.aus={b:[x+.02,.34,.79,30+w,5],r:[-14,0,0],fd:[x+.02,.56,26+w,0,6],fg:[x+.01,.28,34+w,0,26],ad:arm(88,35,18),ag:arm(110,30,18),fa:[.25,.25],im:[.1,.3,.9]};return o};
const an={
s1:{b:[-.77,-.03,.78,190,10],r:[52,10,-20],fd:[-.80,-.23,190,0,0],fg:[-.80,.23,180,0,14],...a([-.3,.38]),im:[-.35,-.62,-.75]},
s2:{b:[-.80,.05,.80,172,0],r:[-22,-2,0],fd:[-.80,-.23,190,0,14],fg:[-.80,.23,180,0,0],ad:[-.15,.33,.24,.9,.1,.3,-.1,.6,-.7,-.2,.6,.6],ag:[-.15,.33,.24,.9,.1,.3,-.1,.6,-.7,-.2,.6,.6],im:[.62,.55,.45]}};
const K3={...an,...satz(3,.28)},K4={...an,...satz(4,.28)},sq=n=>['s1','s2',...Array.from({length:n},(_,i)=>[i?'a'+(i+1):'a1','_b'+(i+1),'_e'+(i+1),(i?'_c':'c')+(i+1),'_m'+(i+1),'_d'+(i+1),'_l'+(i+1)]).flat(),'end','_en2','abw','_au1','aus'],du={s2:450,end:77,en2:60,abw:60,au1:300,aus:420};
// Rhythmus nach Messwerten: Beidbein- und Einbeinstütz dauern etwa gleich lang und werden von Drehung zu Drehung kürzer (in Sekunden)
[[.27,.30],[.33,.29],[.28,.26],[.23,.23]].forEach(([z,e],i)=>{const t={l:[i,.3*z],a:[i+1,.3*z],b:[i+1,.4*z],e:[i+1,.26*e],c:[i+1,.26*e],m:[i+1,.24*e],d:[i+1,.24*e]};for(const k in t)du[k+t[k][0]]=Math.round(1000*t[k][1])});du.a1=400;du.b1=200;du.l4=du.l3;delete du.l0;
const g={an:['hammer'],ger:'hammer',rel:'abw',blo:'abw',wi:41,v:[19.6,17],weit:.5,dur:du};
const spaeter=(n,t)=>[n,t,['Zug halten|B|i|ere gmax lat|rect ilio|Mit jeder Drehung wächst die Zugkraft des Hammers.','Auf Ferse und Ballen drehen|G|k|calf tib gmed||Der Drehfuß rollt von der Ferse auf den Ballen.','Rumpf stabil halten|B|i|obl rect|ere|Die Schultern bleiben entspannt, der Rumpf überträgt den Zug.','Griff halten|B|i|ffl|fex|Die Finger tragen am Ende ein Mehrfaches des Körpergewichts.']];
ATLAS.add({id:'hammer',griff:[1,1],name:'Hammerwurf',gr:'Wurf und Stoß',seite:['Schwungbein','Schwungbeinseite','Drehbeinseite'],
info:'Athlet und Hammer drehen umeinander. Der Körper hält mit gestreckten Armen gegen einen Zug, der im Abwurf ein Mehrfaches des Körpergewichts erreicht. Rücken und Gesäß tragen die Hauptlast.',ps:K3,start:'a1',
tech:[{k:'3',n:'3 Drehungen',seq:sq(3),...g},{k:'4',n:'4 Drehungen',seq:sq(4),ps:K4,...g}],
ph:{
s1:['Anschwung','Der Hammer schwingt von der Schwungbeinseite tief nach vorn.',['Rumpf aufdrehen|G|k|obl|obl:D|Holt den Hammer weit zurück.','Rücken halten|B|i|ere|rect|Gerader Rücken trotz tiefer Haltung.','Arme lang lassen|B|e|lat trap|delta|Die Arme sind Seile, sie ziehen nicht.']],
s2:['Schwung über den Kopf','Der Hammer läuft hinter dem Kopf herum, der Körper hält dagegen.',['Arme über den Kopf führen|B|k|delta trap|lat|Die Ellenbogen beugen sich nur kurz.','Gewicht gegenlagern|B|i|gmed add obl||Die Hüfte schiebt gegen den Hammer.','Griff halten|B|i|ffl|fex|Locker, aber sicher.']],
a1:['Zweibeinstütz','Beide Füße stehen, der Hammer läuft durch den tiefsten Punkt. Hier wird beschleunigt. Arme und Schultern bilden ein Dreieck, das Seil verlängert es.',['Aus den Beinen beschleunigen|B|k|quad gmax|ham ilio|Druck in den Boden, während der Hammer fällt.','Rücken halten|B|i|ere lat|rect|Hält die Verbindung zwischen Beinen und Armen.','Rumpf mitdrehen|D|k|obl|obl:G|Dreht in Wurfrichtung.','Griff halten|B|i|ffl|fex|Die Zugkraft steigt.']],
c1:['Einbeinstütz','Nur das Drehbein steht, der Hammer ist am höchsten Punkt. Das Schwungbein bleibt eng und tief. Das Becken dreht den Schultern voraus, bis der Schwungfuß früh wieder landet.',['Drehbein stabilisieren|G|i|quad gmed gmax|add ham|Tiefe Hüfte, gebeugtes Knie.','Schwungbein eng führen|D|k|add ilio|gmed gmax|Je enger das Bein, desto schneller die Drehung.','Auf der Außenkante drehen|G|i|calf tib||Der Fuß dreht über Ferse, Außenkante und Ballen.','Gegen den Hammer lehnen|B|i|ere gmax|rect|Der Körper bleibt im Gleichgewicht mit dem Zug.']],
a2:spaeter('Drehung 2','Der Hammer wird schneller, die Bahn steiler.'),a3:spaeter('Drehung 3','Tempo und Zug steigen weiter, die Hüfte sinkt tiefer.'),a4:spaeter('Drehung 4','Die zusätzliche Drehung bringt Tempo, verlangt aber mehr Platz und Gleichgewicht.'),
end:['Endbeschleunigung','Der letzte Zweibeinstütz: Beide Beine schieben, der Hammer läuft tief vorbei.',['Beine strecken|B|k|quad gmax ham|ilio|Der stärkste Druck der ganzen Bewegung.','Rücken aufrichten|B|k|ere|rect|Hebt den Hammer mit.','Rumpf drehen|D|k|obl|obl:G|Bis zur Wurfrichtung.']],
abw:['Abwurf','Der Körper streckt sich vollständig, das Drehbein bleibt fest. Der Hammer verlässt die Hände auf Schulterhöhe.',['Drehbein sperren|G|i|quad gmax calf|ham ilio tib|Bildet die Achse für den Abwurf.','Körper strecken|B|k|gmax ere|ilio rect|Von den Füßen bis zu den Händen.','Arme hochziehen|B|k|delta trap|lat|Folgen dem Hammer nach oben.','Drehung bremsen|G|e|obl|obl:D|Verhindert das Überdrehen.']],
aus:['Ausbalancieren','Der Zug ist plötzlich weg. Der Körper muss im Ring stehen bleiben.',['Gleichgewicht halten|B|i|gmed add calf tib||Seitliche Hüfte und Sprunggelenk stabilisieren.','Rumpf stabilisieren|B|i|rect obl ere||Fängt den Gegenruck auf.','Arme abbremsen|B|e|lat deltp|delta|Stoppt die Aufwärtsbewegung.']]}});
}
