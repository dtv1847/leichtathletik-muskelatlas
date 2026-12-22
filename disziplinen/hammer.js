{
const{arm,A}=ATLAS,hi=(u=-.2,v=.44,o=-.15)=>[o,u,v,.6,-.75,0,-.15,u*.6,1,-.1,-1,-.1],a=x=>({ad:hi(...x),ag:hi(...x)});
// Eine Drehung in vier Haltungen: tiefster Punkt, Aufstieg, höchster Punkt, Abstieg
const dreh=(i,x,d,t)=>{const w=-360*i,L=[-.05-t*.01,.03*i];return{
a:{b:[x+.07+L[1],0,.72-.012*i,186+w,3],r:[14,4,0],fd:[x,-.21,190+w,0,0],fg:[x,.21,172+w,0,0],...a([-.24,.44]),im:[-.78,-.62,-.12]},
b:{b:[x+.02,.06-L[1],.73-.01*i,88+w,-3],r:[6,4,0],fd:[x+.03,-.19,112+w,.0,46],fg:[x,.21,84+w,0,-9],...a([-.08,.47]),im:[-.02,-.02,1]},
e:{b:[x-.01-.5*L[1],.12,.742-.01*i,42+w,-4],r:[6,3,0],fd:[x-.24,.17,60+w,.15,34],fg:[x+.01,.205,38+w,0,-7],...a([-.02,.475]),im:[.60,.20,.77]},
c:{b:[x-.03-L[1],.17,.75-.01*i,-4+w,-5],r:[6,2,0],fd:[x-.06,.46,12+w,.2,38],fg:[x+.02,.20,-6+w,0,-4],...a([.03,.48]),im:[.93,.36,.05]},
d:{b:[x+.09,.17+L[1],.73-.012*i,-92+w,-2],r:[16,3,0],fd:[x+.33,.05,-80+w,.12,18],fg:[x+d*.5,.21,-96+w,0,18],...a([-.08,.47]),im:[.05,.06,-1]}}};
const satz=(n,d)=>{const o={},x0=-.80;for(let i=0;i<n;i++){const t=dreh(i,x0+i*d,d,i);for(const k in t)o[k+(i+1)]=t[k]}const x=x0+n*d,w=-360*n;
 o.end={b:[x+.08,0,.69,184+w,6],r:[18,6,0],fd:[x,-.20,186+w,0,6],fg:[x,.21,168+w,0,0],...a([-.27,.42]),im:[-.78,-.58,-.15]};
 o.abw={b:[x+.03,.04,.86,98+w,-9],r:[-6,-10,-10,-6],fd:[x-.02,-.17,112+w,0,48],fg:[x,.21,72+w,0,6],...a([.26,.40]),im:[.12,.32,.94]};
 o.au1={b:[x+.03,.12,.83,68+w,-2],r:[-12,-5,-5],fd:[x-.24,.15,84+w,.13,34],fg:[x,.205,50+w,0,10],ad:arm(110,30,18),ag:arm(125,30,18),fa:[.25,.25],im:[.1,.3,.9]};
 o.aus={b:[x+.02,.34,.79,30+w,5],r:[-14,0,0],fd:[x+.02,.56,26+w,0,6],fg:[x-.02,.20,34+w,0,26],ad:arm(88,35,18),ag:arm(110,30,18),fa:[.25,.25],im:[.1,.3,.9]};return o};
const an={
s1:{b:[-.77,-.03,.78,190,10],r:[52,10,-20],fd:[-.80,-.23,190,0,0],fg:[-.80,.23,170,0,14],...a([-.3,.38]),im:[-.35,-.62,-.75]},
s2:{b:[-.80,.05,.80,172,0],r:[-22,-2,0],fd:[-.80,-.23,190,0,14],fg:[-.80,.23,170,0,0],ad:[-.15,.33,.24,.9,.1,.3,-.1,.6,-.7,-.2,.6,.6],ag:[-.15,.33,.24,.9,.1,.3,-.1,.6,-.7,-.2,.6,.6],im:[.62,.55,.45]}};
const K3={...an,...satz(3,.37)},K4={...an,...satz(4,.29)},sq=n=>['s1','s2',...Array.from({length:n},(_,i)=>[i?'a'+(i+1):'a1','_b'+(i+1),'_e'+(i+1),(i?'_c':'c')+(i+1),'_d'+(i+1)]).flat(),'end','abw','_au1','aus'],du={s2:700,end:240,abw:330,au1:350,aus:350};
for(let i=1;i<5;i++)for(const k of'abcde')du[k+i]=[0,430,330,260,210][i]*(k=='e'||k=='c'?.5:1);du.a1=650;
const g={an:['hammer'],ger:'hammer',rel:'abw',blo:'abw',wi:41,v:[6,5],weit:.5,dur:du};
const spaeter=(n,t)=>[n,t,['Zug halten|B|i|ere gmax lat|rect ilio|Mit jeder Drehung wächst die Zugkraft des Hammers.','Auf Ferse und Ballen drehen|G|k|calf tib gmed||Der Drehfuß rollt von der Ferse auf den Ballen.','Rumpf stabil halten|B|i|obl rect|ere|Die Schultern bleiben entspannt, der Rumpf überträgt den Zug.','Griff halten|B|i|ffl|fex|Die Finger tragen am Ende ein Mehrfaches des Körpergewichts.']];
ATLAS.add({id:'hammer',griff:[1,1],name:'Hammerwurf',gr:'Wurf und Stoß',seite:['Schwungbein','Schwungbeinseite','Drehbeinseite'],
info:'Athlet und Hammer drehen umeinander. Der Körper hält mit gestreckten Armen gegen einen Zug, der im Abwurf ein Mehrfaches des Körpergewichts erreicht. Rücken und Gesäß tragen die Hauptlast.',ps:K3,start:'a1',
tech:[{k:'3',n:'3 Drehungen',seq:sq(3),...g},{k:'4',n:'4 Drehungen',seq:sq(4),ps:K4,...g}],
ph:{
s1:['Anschwung','Der Hammer schwingt von der Schwungbeinseite tief nach vorn.',['Rumpf aufdrehen|G|k|obl|obl:D|Holt den Hammer weit zurück.','Rücken halten|B|i|ere|rect|Gerader Rücken trotz tiefer Haltung.','Arme lang lassen|B|e|lat trap|delta|Die Arme sind Seile, sie ziehen nicht.']],
s2:['Schwung über den Kopf','Der Hammer läuft hinter dem Kopf herum, der Körper hält dagegen.',['Arme über den Kopf führen|B|k|delta trap|lat|Die Ellenbogen beugen sich nur kurz.','Gewicht gegenlagern|B|i|gmed add obl||Die Hüfte schiebt gegen den Hammer.','Griff halten|B|i|ffl|fex|Locker, aber sicher.']],
a1:['Zweibeinstütz','Beide Füße stehen, der Hammer läuft durch den tiefsten Punkt. Hier wird beschleunigt.',['Aus den Beinen beschleunigen|B|k|quad gmax|ham ilio|Druck in den Boden, während der Hammer fällt.','Rücken halten|B|i|ere lat|rect|Hält die Verbindung zwischen Beinen und Armen.','Rumpf mitdrehen|D|k|obl|obl:G|Dreht in Wurfrichtung.','Griff halten|B|i|ffl|fex|Die Zugkraft steigt.']],
c1:['Einbeinstütz','Nur das Drehbein steht, der Hammer ist am höchsten Punkt. Das Schwungbein bleibt eng.',['Drehbein stabilisieren|G|i|quad gmed gmax|add ham|Tiefe Hüfte, gebeugtes Knie.','Schwungbein eng führen|D|k|add ilio|gmed gmax|Je enger das Bein, desto schneller die Drehung.','Auf der Außenkante drehen|G|i|calf tib||Der Fuß dreht über Ferse, Außenkante und Ballen.','Gegen den Hammer lehnen|B|i|ere gmax|rect|Der Körper bleibt im Gleichgewicht mit dem Zug.']],
a2:spaeter('Drehung 2','Der Hammer wird schneller, die Bahn steiler.'),a3:spaeter('Drehung 3','Tempo und Zug steigen weiter, die Hüfte sinkt tiefer.'),a4:spaeter('Drehung 4','Die zusätzliche Drehung bringt Tempo, verlangt aber mehr Platz und Gleichgewicht.'),
end:['Endbeschleunigung','Der letzte Zweibeinstütz: Beide Beine schieben, der Hammer läuft tief vorbei.',['Beine strecken|B|k|quad gmax ham|ilio|Der stärkste Druck der ganzen Bewegung.','Rücken aufrichten|B|k|ere|rect|Hebt den Hammer mit.','Rumpf drehen|D|k|obl|obl:G|Bis zur Wurfrichtung.']],
abw:['Abwurf','Der Körper streckt sich vollständig, das Drehbein bleibt fest. Der Hammer verlässt die Hände auf Schulterhöhe.',['Drehbein sperren|G|i|quad gmax calf|ham ilio tib|Bildet die Achse für den Abwurf.','Körper strecken|B|k|gmax ere|ilio rect|Von den Füßen bis zu den Händen.','Arme hochziehen|B|k|delta trap|lat|Folgen dem Hammer nach oben.','Drehung bremsen|G|e|obl|obl:D|Verhindert das Überdrehen.']],
aus:['Ausbalancieren','Der Zug ist plötzlich weg. Der Körper muss im Ring stehen bleiben.',['Gleichgewicht halten|B|i|gmed add calf tib||Seitliche Hüfte und Sprunggelenk stabilisieren.','Rumpf stabilisieren|B|i|rect obl ere||Fängt den Gegenruck auf.','Arme abbremsen|B|e|lat deltp|delta|Stoppt die Aufwärtsbewegung.']]}});
}
