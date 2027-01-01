{
const{arm,flip}=ATLAS;
// Laufzyklus aus wenigen Winkeln. Bein: [Hüftbeugung, Abspreizen, Drehung, Kniebeugung, Fußstreckung]
// Arme, Becken und Schultern schwingen wie ein Pendel durch den ganzen Schritt, auch im Flug. t = Zeit im Schritt (0 Aufsetzen, 1 Aufsetzen des anderen Fußes)
ATLAS.lauf=g=>{const s=g.step,a=g.arm,B=g.bal,w=B?[0,(B[0]-B[1])/s,(B[0]-B[2])/s]:[0,.24,.5],Z=[...w,(w[2]+1)/2].map(t=>Math.sin(Math.PI*(t-.3*w[2]))),
 // Vorn ist der Ellenbogen enger, beim Rückschwung öffnet er sich, wenn die Hand die Hüfte passiert
 sch=(z,vor)=>arm(z>0?z*a[0]:z*a[1],a[2]+(z>0?14*z:-6*z)-(vor?2:14)*(1-z*z)),AD=i=>sch(Z[i],1),AG=i=>sch(-Z[i],0),yw=i=>g.yaw*1.25*Z[i],tw=i=>-g.yaw*2.6*Z[i],
 k1={b:[0,0,0,yw(0),g.lean],r:[tw(0),g.bend||0,0],ld:g.td,lg:g.sw1,st:['D',0],ad:AD(0),ag:AG(0)},
 k2={b:[0,0,0,yw(1),g.lean],r:[tw(1),g.bend||0,0],ld:g.ms,lg:g.sw2,st:['D',0],ad:AD(1),ag:AG(1)},
 k3={b:[0,0,0,yw(2),g.lean],r:[tw(2),g.bend||0,0],ld:g.to,lg:g.up,st:['D',0],ad:AD(2),ag:AG(2)},
 k3b={b:[g.fx,0,g.fh,yw(3),g.lean],r:[tw(3),g.bend||0,0],ld:g.fo,lg:g.re,ad:AD(3),ag:AG(3)};
 // Feste Hüfthöhe: Becken und Stützfuß vorgeben, das Knie ergibt sich. bal = Ballen vor (+) oder hinter (-) der Hüfte
 if(g.hh)[k1,k2,k3].forEach((k,i)=>{delete k.st;delete k.ld;k.b[0]=-g.bal[i];k.b[2]=g.hh;k.fd=[-.13,.045,0,0,g.fer[i]]});
 return{k1,k2,k3,k3b,k4:flip(k1,s),k5:flip(k2,s),k6:flip(k3,s),k7:flip(k3b,s)}};
const SP={lean:8,yaw:6,step:2.1,hh:.86,bal:[.21,-.02,-.362],fer:[14,16,74],arm:[56,62,84],td:[33,-4,0,16,2],sw1:[28,0,0,119,8],ms:[14,-4,0,36,-20],sw2:[50,0,0,118,0],to:[-13,-4,0,13,34],up:[77,0,0,96,-6],fo:[-13,0,0,76,30],re:[66,0,0,50,-2],fx:1.137,fh:.86},sp=ATLAS.lauf(SP);
// Einstellbare Bodenkontaktzeit im fliegenden Sprint. Ausgangspunkt sind Messwerte von Usain Bolt (Zagreb 2011, Čoh und andere 2018):
// Kontakt 86 ms, Flug 145 ms, 12,14 m/s. Weg am Boden und Flugzeit bleiben gleich, der Rest folgt aus der Mechanik.
// Mittlere Kraft = Gewicht mal (Kontakt + Flug) / Kontakt, Kraftverlauf als halbe Sinuswelle, daraus Spitzenkraft und Weg des Schwerpunkts.
const BO={tc:.086,tf:.145,v:12.14},physik=t=>{const f=BO.tf,L=BO.v*BO.tc,v=L/t,g=9.81;return{t,f,v,schritt:v*(t+f),frequenz:1/(t+f),mittel:1+f/t,spitze:Math.PI/2*(1+f/t),sinkt:g*t*(.15915*f+.03416*t)*100,steigt:g*f*f/8*100}};
// Langsamer Lauf als Gegenstück zum Sprint: weniger Kniehub, Aufsatz weiter vor der Hüfte, kleinere Arme
const LS={lean:4,yaw:4,hh:.845,bal:[.32,0,-.36],fer:[2,0,60],arm:[22,30,80],td:[33,-4,0,16,2],sw1:[-4,0,0,58,16],ms:[14,-4,0,36,-20],sw2:[38,0,0,100,0],to:[-13,-4,0,13,34],up:[40,0,0,42,-4],fo:[-16,0,0,34,30],re:[38,0,0,40,-4]};
// Fußaufsatz wie bei Bolt: 34 cm vor dem Körperschwerpunkt, das Knie fast gestreckt (umgerechnet auf die Größe des Modells)
const BA={bal:[.38,-.02,-.362],fer:[12,20,74],re:[62,0,0,37,-6]};
const kontakt=(ms,wieB)=>{const SQ=wieB?{...SP,...BA}:SP;const P=physik(ms/1000),B=physik(BO.tc),q=Math.max(0,Math.min(1,(P.v-1.2)/(BO.v-1.2)))**.6,mi=(a,b)=>Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*q):a+(b-a)*q,g={step:2.1*P.schritt/B.schritt};
 for(const k in LS)g[k]=mi(LS[k],SQ[k]);g.fh=g.hh;g.fx=(g.step-g.bal[0]-g.bal[2])/2;const ps=ATLAS.lauf(g),d=P.sinkt-B.sinkt,s=17*(1-Math.exp(-d/17))/100;for(const k of['k2','k5'])ps[k]={...ps[k],b:ps[k].b.map((v,i)=>i==2?v-s:v)};
 return{kz:ms,wieB:!!wieB,kmod:(g.bal[0]-g.bal[2])/(g.step/(P.t+P.f))*1000,phys:P,cyc:2*g.step,tempo:g.step/(P.t+P.f),ps}};
const wieKontakt=function(ms,wieB){const b=kontakt(ms,wieB);Object.assign(this,b,{p:Object.fromEntries(this.key.map(z=>[z,b.ps[z]])),id:'sprint-fl-'+ms+(wieB?'b':'')})};
const kur=p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,{...v,kurve:-13}]));
const hand=(x,z,y=.1)=>({W:[x,y,z],po:[-.3,.1,Math.sign(z)*1],fi:[.25,-1,0],pa:[.75,.1,0],f:.04});
const BD=[-.72,.1,0,.05,47],BG=[-1.10,-.1,0,.06,60];
const S={
s1:{bl:'DG',b:[-.54,0,.475,0,74],r:[0,14,0,-30],fd:BD,fg:[...BG,[.25,-1,0]],ad:hand(-.075,.25),ag:hand(-.075,-.25)},
s2:{bl:'DG',b:[-.59,0,.775,0,103],r:[0,3,0,-40],fd:BD,fg:BG,ad:hand(-.075,.25),ag:hand(-.075,-.25)},
s3:{bl:'D',b:[0,0,0,6,46],r:[-10,4,0],ld:[2,-2,0,10,30],lg:[104,0,0,102,-10],st:['D',-.60,.1,.03],ad:arm(105,75),ag:arm(-68,60)},
// Dreipunktstart: beide Füße und die Hand gegenüber dem vorderen Bein am Boden, ohne Block
t1:{b:[-.66,0,.66,0,84],r:[0,10,0,-34],fd:[-.62,.09,0,0,14],fg:[-1.04,-.09,0,0,46],ad:arm(-18,60),ag:hand(-.085,-.17)},
t2:{b:[-.52,0,.745,0,98],r:[-6,3,0,-40],fd:[-.62,.09,0,0,26],fg:[-1.04,-.09,0,0,54],ad:arm(-42,88),ag:hand(-.085,-.17)},
t3:{luft:'G',b:[0,0,0,6,46],r:[-10,4,0],ld:[2,-2,0,10,30],lg:[104,0,0,102,-10],st:['D',-.50,.09],ad:arm(105,75),ag:arm(-68,60)},
s4:{b:[0,0,0,4,40],r:[8,4,0],lg:[58,-3,0,74,-14],ld:[12,4,0,88,15],st:['G',.42,-.06],ad:arm(-20,85),ag:arm(30,90)},
s5:{b:[0,0,0,-6,36],r:[10,4,0],lg:[4,-3,0,10,33],ld:[100,0,0,98,-10],st:['G',.42,-.06],ad:arm(-66,75),ag:arm(80,80)},
s6:{b:[0,0,0,-4,27],r:[8,2,0],ld:[46,-3,0,50,-10],lg:[8,5,0,95,12],st:['D',1.75,.05],ad:arm(-30,88),ag:arm(38,90)},
s7:{b:[0,0,0,6,24],r:[-11,2,0],ld:[0,-3,0,11,34],lg:[96,0,0,98,-8],st:['D',1.75,.05],ad:arm(68,80),ag:arm(-66,85)}};
Object.assign(S,{
// Hochstart: Schrittstellung, der Arm der Gegenseite ist vorn
h1:{b:[-.33,0,.835,0,18],r:[0,6,0,-8],fd:[-.22,.09,0,0,4],fg:[-.58,-.09,0,0,34],ad:arm(-28,80),ag:arm(30,88)},
h2:{b:[-.24,0,.765,0,38],r:[0,6,0,-22],fd:[-.22,.09,0,0,12],fg:[-.58,-.09,0,0,48],ad:arm(-46,86),ag:arm(38,92)},
h3:{b:[0,0,0,6,38],r:[-10,4,0],ld:[2,-2,0,10,30],lg:[100,0,0,102,-10],st:['D',-.10,.09],ad:arm(98,75),ag:arm(-66,62)}});
ATLAS.startHaltung=S;ATLAS.block={D:BD,G:BG};
const vor=(p,dx,l=0)=>{const q=ATLAS.ort(p,dx);q.b[4]-=l;return q},HS={s4:vor(S.s4,.40,6),s5:vor(S.s5,.40,6),s6:vor(S.s6,.40,5),s7:vor(S.s7,.40,5)};
// Kurze Ruhe in der Fertigstellung, danach Zeiten wie im Wettkampf (Millisekunden bis zur jeweiligen Haltung)
S.s2r=S.s2;S.t2r=S.t2;S.h2r=S.h2;const K={...sp,...S};
const Z=['k1','k2','k3','k3b','k4','k5','k6','k7'],P={
s1:['Auf die Plätze','Fünf Stützpunkte: beide Hände, beide Füße an den Fußplatten und das hintere Knie am Boden. Die Schultern stehen etwa über den Händen.',['Schultergürtel stützen|B|i|serr tri|trap bic|Die Arme sind gestreckt, der Sägemuskel hält das Schulterblatt am Brustkorb.','Rumpf halten|B|i|rect obl|ere|Der Rücken bleibt lang und ruhig.']],
s2:['Fertig','Das Becken steigt über Schulterhöhe. Das vordere Knie ist etwa rechtwinklig, das hintere offener.',['Beine vorspannen|B|i|quad gmax ham|ilio|Beide Füße drücken schon jetzt gegen die Blöcke.','Rumpf halten|B|i|ere rect||Vorder- und Rückseite spannen gemeinsam.','Schultergürtel stützen|B|i|serr tri|trap bic|Das Gewicht verlagert sich leicht auf die Hände.']],
s3:['Abdruck aus dem Block','Das vordere Bein streckt sich vollständig, der Körper bildet eine schräge Linie. Das hintere Knie schießt nach vorn.',['Hüftstreckung|D|k|gmax ham|ilio|Der größte Schub kommt aus Gesäß und Oberschenkelrückseite.','Kniestreckung|D|k|quad|ham|Knie und Hüfte strecken sich gemeinsam.','Fußstreckung|D|k|calf|tib|Letzter Druck gegen den Block.','Knievorschub|G|k|ilio quad|gmax ham|Flach nach vorn, der Fuß bleibt nah am Boden.','Armschwung|B|k|delta deltp|lat pec|Die Arme reißen gegengleich weit durch.']],
t1:['Aufstellung','Beide Füße stehen auf dem Boden, dazu nur eine Hand: die gegenüber dem vorderen Bein. Der andere Arm hängt locker neben der Hüfte. So starten oft Staffelläufer 2 bis 4 und Sprinter im Training. Im Einzelsprint bis 400 m ist im Wettkampf der Tiefstart aus dem Block Pflicht.',['Stützarm stabilisieren|G|i|serr tri|trap bic|Der Arm ist gestreckt, trägt aber wenig Gewicht.','Rumpf halten|B|i|rect obl ere||Das Becken bleibt gerade, obwohl eine Hand fehlt.','Beine beugen|B|e|quad gmax|ham|Die Knie geben ruhig nach.']],
t2:['Fertig','Das Becken steigt bis etwa Schulterhöhe oder leicht darüber, das Gewicht wandert auf das vordere Bein und die Hand. Der freie Arm ist hinten schon zum Schwung bereit.',['Vorderes Bein vorspannen|D|i|quad gmax ham|ilio|Es trägt den größten Teil des Gewichts.','Hinteres Bein vorspannen|G|i|calf quad|tib|Der Ballen drückt in die Bahn, weil es keine Fußplatte gibt.','Verdrehung verhindern|B|i|obl rect ere||Mit nur einer Hand muss der Rumpf stärker gegen das Verdrehen arbeiten als im Block.','Stützarm halten|G|i|serr tri|trap bic|Die Schulter steht etwa über der Hand.','Freien Arm hinten halten|D|i|deltp lat|delta|Der Ellenbogen ist hoch, die Hand an der Hüfte.']],
t3:['Abdruck ohne Block','Das vordere Bein streckt sich ganz, das hintere Knie schießt nach vorn. Der freie Arm reißt nach vorn, der Stützarm nach hinten.',['Hüftstreckung|D|k|gmax ham|ilio|Der größte Schub kommt aus dem vorderen Bein.','Kniestreckung|D|k|quad|ham|Knie und Hüfte strecken sich gemeinsam.','Fußstreckung|D|k|calf|tib|Der Fuß braucht festen Halt auf der Bahn, am besten mit Spikes.','Knievorschub|G|k|ilio quad|gmax ham|Flach und schnell nach vorn.','Freier Arm nach vorn|D|k|delta|deltp lat|Gibt den ersten Takt vor.','Stützarm nach hinten|G|k|deltp lat|delta|Die Hand löst sich zuerst vom Boden.']],
h1:['Aufstellung im Hochstart','Schrittstellung hinter der Linie, das stärkere Bein steht vorn. Der Arm gegenüber dem vorderen Bein ist vorn. Im Wettkampf startet man so ab 800 m, dazu bei Kindern, in der Staffel und oft im Training.',['Vorderes Bein belasten|D|i|quad gmax|ham|Es trägt den größten Teil des Gewichts.','Hinteren Fuß aufstellen|G|i|calf|tib|Der Ballen drückt leicht in die Bahn.','Rumpf halten|B|i|ere rect||Lang und ruhig, Schultern locker.']],
h2:['Bereit zum Ablaufen','Der Körper senkt sich und neigt sich nach vorn, bis das Gewicht über dem vorderen Ballen steht.',['Vorderes Bein vorspannen|D|e|quad gmax ham|ilio|Das Knie beugt sich, die Ferse löst sich leicht.','Hinteres Bein vorspannen|G|i|calf quad|tib|Drückt beim Start zuerst ab.','Rumpf halten|B|i|ere rect obl||Rücken und Kopf bilden eine Linie.','Arme bereithalten|B|i|deltp delta|lat|Gebeugt und gegengleich zu den Beinen.']],
h3:['Abdruck aus dem Stand','Das vordere Bein streckt sich ganz, das hintere Knie schießt nach vorn. Die Arme wechseln kräftig.',['Hüftstreckung|D|k|gmax ham|ilio|Schiebt den Körper nach vorn.','Kniestreckung|D|k|quad|ham|Knie und Hüfte strecken sich gemeinsam.','Fußstreckung|D|k|calf|tib|Der Fuß drückt über den Großzehenballen ab.','Knievorschub|G|k|ilio quad|gmax ham|Flach nach vorn.','Armschwung|B|k|delta deltp|lat pec|Weit und gegengleich.']],
s4:['Erster Kontakt {G}','Der {Ge} Fuß setzt leicht hinter der Hüfte auf. Der Körper bleibt in Vorlage, das {De} Bein zieht flach nach vorn.',['Knie vorziehen|D|k|ilio|gmax ham|Der Fuß bleibt nah am Boden.','Hüftstreckung|G|k|gmax ham|ilio|Beginnt sofort mit dem Kontakt.','Knie stabilisieren|G|i|quad|ham|Das Knie gibt möglichst wenig nach.','Fuß versteifen|G|e|calf|tib|Aufsatz auf dem Ballen, die Ferse bleibt oben.','Becken stabilisieren|G|i|gmed|add|Verhindert, dass die freie Seite absinkt.','Rumpf halten|B|i|ere rect obl||Der Oberkörper knickt nicht in der Hüfte ab.']],
s5:['Abdruck {G}','Lange Abdrücke mit Druck nach hinten unten. Mit jedem Schritt richtet sich der Körper etwas auf.',['Hüftstreckung|G|k|gmax ham|ilio|Treibt den Körper nach vorn.','Kniestreckung|G|k|quad|ham|In der Beschleunigung arbeitet der Quadrizeps mehr als im fliegenden Sprint.','Fußstreckung|G|k|calf|tib|Drückt über den Großzehenballen ab.','Kniehub|D|k|ilio quad|gmax ham|Bereitet den nächsten kräftigen Abdruck vor.']],
s6:['Zweiter Kontakt {D}','Der {De} Fuß setzt fast unter der Hüfte auf, das {Ge} Bein zieht nach vorn. Die Hüfte steigt gleichmäßig weiter.',['Hüftstreckung|D|k|gmax ham|ilio|Zieht den Körper über den Fuß.','Knie stabilisieren|D|e|quad|ham|Das Knie gibt wenig nach.','Fuß versteifen|D|e|calf|tib|Die Ferse bleibt oben.','Becken stabilisieren|D|i|gmed|add|Hält das Becken waagerecht.','Knie vorziehen|G|k|ilio|gmax ham|Etwas höher als im ersten Schritt.']],
s7:['Abdruck {D}, Aufrichten','Die Vorlage wird kleiner, die Schritte werden länger und schneller.',['Hüftstreckung|D|k|gmax ham|ilio|Die Oberschenkelrückseite übernimmt immer mehr Arbeit.','Fußstreckung|D|k|calf|tib|Kurzer, harter Kontakt.','Kniehub|G|k|ilio quad|gmax ham|Das Knie steigt höher als im ersten Schritt.','Rumpf halten|B|i|ere rect obl||Das Becken bleibt aufgerichtet.']]};
const arme=(v,h)=>[`Arm {${v}} nach vorn|${v}|k|delta|deltp lat|Schwingt gegengleich zum Bein.`,`Arm {${h}} nach hinten|${h}|k|deltp lat|delta|Der Ellenbogen führt.`];
const halb={
k1:['Bodenkontakt {D}','Der {De} Fuß setzt aktiv von oben auf dem Ballen auf, fast senkrecht unter der Hüfte. Das {Ge} Knie zieht gleichzeitig schon nach vorn.',['Bein nach hinten ziehen|D|k|gmax ham|ilio|Das Gesäß arbeitet jetzt am stärksten.','Fuß versteifen|D|e|calf|tib|Die Achillessehne speichert Energie wie eine Feder.','Knie stabilisieren|D|e|quad|ham|Hält die Hüfte auf einer Höhe.','Becken stabilisieren|D|i|gmed|add|Hält das Becken waagerecht.','Knie vorziehen|G|k|ilio|gmax ham|Das freie Bein überholt eng gefaltet.']],
k2:['Mittelstütz {D}','Der Körper zieht über den {De}n Fuß, ohne abzusinken. Das {Ge} Bein schwingt nach vorn oben.',['Stützbein halten|D|i|quad gmax|ilio|Das Bein sackt nicht ein.','Wade vorspannen|D|e|calf|tib|Größte Dehnung der Achillessehne.','Becken stabilisieren|D|i|gmed|add|Ein Bein trägt hier ein Mehrfaches des Körpergewichts.','Kniehub|G|k|ilio quad|gmax ham|Der Oberschenkel beschleunigt nach oben.','Fuß anziehen|G|i|tib|calf|Hält das Sprunggelenk vorgespannt.',...arme('D','G')]],
k3:['Abdruck {D}','Das {De} Bein drückt nach hinten, nicht nach oben. Das {Ge} Knie ist oben, die Hüfte bleibt hoch.',['Fußstreckung|D|k|calf|tib|Den letzten Schub gibt die Wade.','Hüftstreckung ausklingen|D|k|ham|quad|Gesäß und Rückseite lassen schon nach.','Hüftbeuger spannt sich vor|D|e|ilio|gmax|Er wird gedehnt und reißt das Bein gleich nach vorn.','Kniehub|G|k|ilio quad|gmax ham|Der Oberschenkel erreicht fast die Waagerechte.','Rumpfdrehung ausgleichen|B|i|obl rect|ere|Schultern und Becken drehen gegengleich.']],
k3b:['Flug, {G} greift aus','Beide Füße sind in der Luft. Das {Ge} Bein wird abgebremst und zieht zurück zum Boden, das {De} Bein reißt nach vorn.',['Unterschenkel abbremsen|G|e|ham|quad|Hier ist die Oberschenkelrückseite am stärksten aktiv. In dieser Phase sind Zerrungen am häufigsten.','Bein senken|G|k|gmax|ilio|Der Fuß bewegt sich schon vor dem Kontakt nach hinten.','Fuß vorspannen|G|i|calf tib||Beide Seiten machen das Sprunggelenk steif.','Bein nach vorn reißen|D|k|ilio quad|gmax ham|Beginnt sofort nach dem Abdruck.',...arme('G','D')]]};
const zu={k1:'k4',k2:'k5',k3:'k6',k3b:'k7'},ganz=ATLAS.takt(halb,zu);
ATLAS.sprintPhasen=ganz;ATLAS.sprintLauf=sp;
// Kurve: gleiche Abfolge, dazu die Seitneigung nach links
const kh={c1:[halb.k1[0],'Die Kurve geht nach links, der Körper neigt sich nach innen. Das linke Bein läuft innen, das rechte außen. '+halb.k1[1],[...halb.k1[2].filter(x=>!x.startsWith('Becken')),'Seitneigung stützen|D|i|gmed add obl||Innen- und Außenseite der Hüfte halten gemeinsam gegen die Fliehkraft.']],c2:[halb.k2[0],'Die Fliehkraft drückt nach außen, das {De} Stützbein hält dagegen. Das {Ge} Bein schwingt nach vorn oben.',[...halb.k2[2].filter(x=>!x.startsWith('Becken')),'Kurvenlage halten|D|i|gmed add obl||Je schneller der Lauf, desto größer der seitliche Druck.']]};
// Standardbahn: Kurvenradius 36,50 m, Geraden 84,39 m, 8 Bahnen zu 1,22 m; s = Bahn der Figur, w = halber Kurvenausschnitt
const OV={r:36.5,g:84.39,b:1.22,n:8,s:2,w:1.48};ATLAS.oval=OV;
const kurv=ATLAS.takt(kh,{c1:'c4',c2:'c5'});
const kp=kur(sp);kp.c1=kp.k1;kp.c2=kp.k2;kp.c4=kp.k4;kp.c5=kp.k5;
ATLAS.add({id:'sprint',name:'Sprint',gr:'Lauf',seite:['Erster Schritt','Körperseite','Körperseite'],
info:'Im Start zählt die Kraft von Gesäß und Quadrizeps, bei Höchsttempo vor allem die Oberschenkelrückseite. Ihr Gegenspieler, der Hüftbeuger, muss genauso schnell sein.',ps:K,
dur:{s2:900,s2r:700,s3:370,t2:900,t2r:700,t3:400,h2:800,h2r:500,h3:420,s4:125,s5:103,s6:155,s7:90},start:'k3',
tech:[{k:'st',n:'Blockstart',seite:['Vorderes Bein','Vorderes Bein','Hinteres Bein'],frei:'e',seq:['s1','s2','_s2r','s3','s4','s5','s6','s7'],ty:.55,an:['start',{D:BD,G:BG}],fol:1},{k:'dp',n:'Dreipunktstart',seite:['Vorderes Bein','Vorderes Bein','Hinteres Bein'],frei:'e',seq:['t1','t2','_t2r','t3','s4','s5','s6','s7'],ty:.6,an:['start'],fol:1},{k:'ho',n:'Hochstart',seite:['Vorderes Bein','Vorderes Bein','Hinteres Bein'],frei:'e',seq:['h1','h2','_h2r','h3','s4','s5','s6','s7'],ps:HS,ty:.7,an:['start'],fol:1},{k:'fl',n:'Fliegend',seq:Z,an:['bahn'],hl:.86,...kontakt(86),bolt:physik(BO.tc),wieKontakt,mind:10,fol:1},{k:'ku',n:'Kurve',seq:['c1','c2','k3','k3b','c4','c5','k6','k7'],an:['oval',OV],oval:OV,ps:kp,hl:.86*Math.cos(13*Math.PI/180),cyc:4.2,tempo:8.9,mind:10,fol:1}],
ph:{...P,...ganz,...kurv}});
}
