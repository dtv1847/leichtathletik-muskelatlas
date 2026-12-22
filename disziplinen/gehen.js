{
const{arm,flip}=ATLAS,s=1.08,g1={b:[0,0,0,-14,2],r:[24,0,-10],ld:[31,-6,0,0,-14],fg:[-.865,-.045,0,.035,60],st:['D',.22],ad:arm(-42,95),ag:arm(26,95)},
g2={b:[0,.03,0,0,2,-7],r:[0,0,0,null,10],ld:[4,-7,0,-1,-3],lg:[22,-2,0,66,-4],st:['D',.22],ad:arm(-4,95),ag:arm(0,95)},K={g1,g2,g3:flip(g1,s),g4:flip(g2,s)};
ATLAS.add({id:'gehen',name:'Gehen',gr:'Lauf',seite:['Erster Schritt','Körperseite','Körperseite'],
info:'Zwei Regeln prägen die Technik: Es darf kein mit bloßem Auge sichtbarer Bodenverlust entstehen, und das vordere Bein muss vom Aufsetzen bis zur Senkrechten gestreckt sein. Hüfte und Schienbeinmuskel arbeiten deshalb besonders viel.',ps:K,start:'g2',
tech:[{k:'g',n:'Gehtechnik',seq:['g1','g2','g3','g4'],an:['bahn'],cyc:2*s,tempo:1.25,fol:1}],
ph:ATLAS.takt({
g1:['Ferse {D}, Abdruck {G}','Beide Füße haben Kontakt. Die {De} Ferse setzt mit gestrecktem Knie auf, der {Ge} Fuß drückt noch ab.',['Fuß absenken|D|e|tib|calf|Der Schienbeinmuskel ermüdet beim Gehen oft zuerst.','Bein nach hinten ziehen|D|k|gmax ham|ilio|Zieht den Körper über den Fuß.','Knie gestreckt halten|D|i|quad|ham|Das Knie bleibt bis zur Senkrechten gestreckt.','Fußstreckung|G|k|calf|tib|Langer Abdruck bis über die Großzehe.','Hüftbeuger spannt sich vor|G|e|ilio|gmax|Startet gleich den Vorschwung.','Becken vordrehen|B|k|obl|ere|Die Hüftdrehung verlängert den Schritt.']],
g2:['Senkrechte {D}, Vorschwung {G}','Das gestreckte Bein {D} steht unter dem Körper. Das {Ge} Bein schwingt flach nach vorn, die Hüfte sinkt auf dieser Seite ab.',['Becken seitlich führen|D|e|gmed|add|Das Absenken ist gewollt, muss aber kontrolliert werden.','Knie gestreckt halten|D|i|quad|ham|Regelpflicht in dieser Phase.','Bein nach vorn führen|G|k|ilio|gmax|Flach, damit der Bodenkontakt nicht verloren geht.','Fuß anziehen|G|k|tib|calf|Bereitet den Fersenaufsatz vor.','Arm {D} nach vorn|D|k|delta|deltp lat|Kräftig und eng am Körper.','Arm {G} nach hinten|G|k|deltp lat|delta|Der Ellenbogen führt.']]},{g1:'g3',g2:'g4'})});
}
