{
const{A,um,kugelHaltung:S}=ATLAS,f=1.17,sk=p=>({...p,b:p.b.map((v,i)=>i<2?v*f:v),fd:p.fd.map((v,i)=>i<2?v*f:v),fg:p.fg.map((v,i)=>i<2?v*f:v)}),pd=[0,-1,.1],
T=(x,y,z)=>A(.505,x,y,z,.2,-.3,-.9,pd),w=(p,tw,ad,im,ag,x={})=>{const q=sk(p);return{...q,r:[tw,...q.r.slice(1)],ad,ag:ag||q.ag,im,...x}},n=[0,1,0];
const K={
ans:w({...S.ans,b:S.ans.b.map((v,i)=>i==3?v-12:v)},60,T(.82,-.12,-.6),[-.1,.98,.1],A(.36,-.7,-.05,.7,.8,-.4,.1,[-.3,-.9,-.2])),
an2:w(S.an2,48,T(.77,-.17,-.64),n),flb:w(S.flb,43,T(.67,-.18,-.73),n),mi2:w(S.mi2,50,T(.75,-.16,-.66),n),
ein:w(S.ein,26,T(.72,-.22,-.68),n),flu:w(S.flu,34,T(.66,-.25,-.72),n),mit:w(S.mit,52,T(.68,-.12,-.74),n),
st2:w(S.st2,46,T(.80,-.2,-.58),[-.1,.97,.1],0,{b:[.40,-.02,.75,-316,2]}),
blo:w(um(S.blo),26,T(.98,-.02,-.22),[-.25,.95,.05],0),
abw:w(um(S.sto),-8,T(.97,.16,.16),[-.45,.88,.05],0),
abf:w(um(S.abf),-26,A(.48,-.35,.2,.9,.9,-.1,-.1,[-.2,-.9,0]),n,0),
stu:w(um(S.sto),-40,A(.47,-.4,.25,.88,.9,-.1,-.1,[-.2,-.9,0]),n,0,{b:[.66,-.08,.81,-374,8],fd:[.30,.1,-385,0,55]})};
// Standwurf: Grundstellung mit Vorschwung und Ausholen in der Wurfauslage
K.ds1=w({b:[.30,-.01,.82,-292,5],r:[0,4,0],fd:[.02,.10,-262,0,0],fg:[.74,-.17,-296,0,0]},-18,ATLAS.beuge([-.22,-.10,.36],[.4,-.8,.2],[.1,.9,.1]),n,A(.40,-.35,-.25,.9,.5,-.8,0,[-.2,.9,.1]));
K.ds2=w({b:[.18,.01,.715,-238,10],r:[0,10,0],fd:[.02,.10,-242,0,10],fg:[.74,-.17,-292,0,14]},50,T(.82,-.14,-.58),n,A(.42,.35,-.15,.9,.6,-.7,-.2,[-.3,-.9,0]));
const g={an:['diskus'],ger:'diskus',rel:'abw',blo:'blo',wi:36,v:[4.5,3]},a=['ans','_an2','ein','flu','_flb','mit','_mi2','st2','blo','abw'];
ATLAS.add({id:'diskus',name:'Diskuswurf',gr:'Wurf und Stoß',seite:['Wurfarm','Wurfseite','Gegenseite'],
info:'Eineinhalb Drehungen bauen Tempo auf, der lange Arm schleppt den Diskus hinterher. Die Drehung geht immer in dieselbe Richtung, entsprechend einseitig arbeitet der Rumpf.',ps:K,
dur:{ds2:850,an2:450,ein:450,flu:600,flb:270,mit:260,mi2:270,st2:310,blo:400,abw:300},start:'st2',
tech:[{k:'um',n:'Mit Umsprung',seq:[...a,'abf'],...g},{k:'st',n:'Stützabwurf',seq:[...a,'stu'],...g},{k:'so',n:'Standwurf',seq:['ds1','ds2','st2','blo','abw','stu'],...g,dur:{ds2:850,st2:520,blo:400,abw:300,stu:420}}],
ph:{
ds1:['Grundstellung mit Vorschwung','Seitlicher Stand in der Wurfauslage. Der Diskus schwingt locker vor den Körper, die freie Hand kann ihn von unten stützen.',['Diskus führen|D|k|pec delta|deltp trap|Locker schwingen, die Finger liegen nur am Rand.','Aufrecht stehen|B|i|quad gmax ere|ham ilio|Knie leicht gebeugt.','Gewicht vorn abfangen|G|i|quad gmed|ham add|Von hier geht es zurück auf das Druckbein.']],
ds2:['Ausholen in die Wurfauslage','Das Gewicht wandert auf das gebeugte Druckbein. Der Arm schwingt weit nach hinten, die Schulter dreht weiter auf als die Hüfte.',['Druckbein beugen|D|e|quad gmax|ham|Das Knie steht über dem Fuß.','Arm zurückführen|D|k|deltp trap|pec delta|Lang und auf Schulterhöhe.','Rumpf aufdrehen|G|k|obl|obl:D|Verdreht Schulter gegen Hüfte.','Brust vorspannen|D|e|pec|deltp trap|Der Diskus bleibt lange hinten.']],
ans:['Anschwung','Der Rumpf dreht weit gegen die Wurfrichtung auf, der Arm bleibt lang und locker.',['Rumpf aufdrehen|G|k|obl|obl:D|Je größer die Verwringung, desto länger der Weg.','Arm zurückführen|D|k|deltp trap|pec delta|Dehnt die Brust vor.','Beine tief halten|B|i|quad gmax|ham|Die Knie bleiben gebeugt.']],
ein:['Eindrehen','Drehung auf dem Ballen der Gegenseite, das andere Bein schwingt weit außen herum.',['Drehbein stützen|G|i|quad gmed|ham add|Trägt das ganze Gewicht in tiefer Hüfte.','Auf dem Ballen drehen|G|i|calf|tib|Die Ferse bleibt oben.','Schwungbein führen|D|k|ilio add|gmax gmed|Weit und flach.','Wurfarm schleppen|D|i|deltp trap|pec|Der Arm bleibt hinter der Schulter.']],
flu:['Umsprung zur Ringmitte','Kurzer, flacher Sprung. Die Beine überholen den Oberkörper.',['Abdruck|G|k|gmax ham calf|ilio tib|Nach vorn in die Mitte, nicht nach oben.','Schwungknie heben|D|k|ilio|gmax|Führt in Wurfrichtung.','Rumpf geschlossen halten|B|i|rect obl|ere|Hält die Verwringung zwischen Hüfte und Schulter.']],
mit:['Landung und Weiterdrehen','Der Fuß landet in der Mitte und dreht ohne Pause weiter.',['Landung abfangen|D|e|quad|ham|Das Knie bleibt gebeugt und aktiv.','Auf dem Ballen drehen|D|i|calf|tib|Die Ferse darf nicht absinken.','Becken stabilisieren|D|i|gmed|add|Drehung auf einem Bein.','Brust vorspannen|D|e|pec|deltp trap|Der Arm liegt weit zurück.','Stemmbein schnell setzen|G|k|quad gmax|ham ilio|Je früher es steht, desto länger der Weg am Gerät.']],
st2:['Wurfauslage','Beide Füße stehen, die Hüfte dreht voraus, Schulter und Diskus folgen später.',['Hüftstreckung|D|k|gmax ham|ilio|Das Druckbein dreht und hebt zugleich.','Kniestreckung|D|k|quad|ham|Drehen vor Strecken.','Rumpf eindrehen|D|k|obl|obl:G|Löst die Verwringung auf.','Stemmbein halten|G|i|quad gmax|ilio|Bereitet den Block vor.','Brust vorspannen|D|e|pec delta|deltp trap|Der Arm wird mitgezogen, nicht aktiv geworfen.']],
blo:['Block','Stemmbein und Gegenarm stoppen die Gegenseite, die Wurfseite dreht um diese Achse weiter.',['Stemmbein sperren|G|i|quad gmax|ilio|Fast gestreckt, lenkt nach oben.','Gegenarm anziehen|G|k|lat bic|delta|Der Ellenbogen geht an die Rippen, die lockere Faust vor die Brust. Das verkürzt den Hebel und beschleunigt die Wurfseite.','Rumpfdrehung bremsen|G|e|obl|obl:D|Der Gegenspieler leistet hier die Hauptarbeit.','Becken festhalten|G|i|add gmed||Verhindert das Weiterdrehen der Hüfte.','Druckbein schiebt|D|k|gmax ham quad|ilio|Drückt weiter gegen die feste Gegenseite.']],
abw:['Abwurf','Der Arm peitscht auf Schulterhöhe nach vorn. Der Diskus rollt über den Zeigefinger ab.',['Arm nach vorn ziehen|D|k|pec delta|deltp trap|Der lange Arm erzeugt das hohe Tempo.','Finger nachdrücken|D|k|ffl|fex|Gibt dem Diskus den Drall.','Druckbein strecken|D|k|gmax quad calf|ilio ham tib|Bis in die Zehen.','Block halten|G|i|quad gmax|ilio|Fest bis zum Abwurf.']],
abf:['Umsprung','Die Beine wechseln nach dem Abwurf, das bremst vor dem Ringrand.',['Arm abbremsen|D|e|infra deltp trap|pec delta|Der lange Hebel belastet die hintere Schulter stark.','Körper abfangen|D|e|quad gmax|ham|Auf gebeugtem Bein.','Drehung stoppen|G|e|obl|obl:D|Bremst den Rumpf.']],
stu:['Stützen','Die Füße bleiben am Boden. Der Körper dreht über dem Stemmbein aus.',['Arm abbremsen|D|e|infra deltp trap|pec delta|Muss ohne Umsprung noch mehr leisten.','Stemmbein halten|G|i|quad gmax gmed|ham add|Fängt die Restdrehung allein ab.','Drehung stoppen|G|e|obl|obl:D|Höhere Belastung für den Rumpf als mit Umsprung.']]}});
}
