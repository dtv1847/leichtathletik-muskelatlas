{
// Letzte drei Schritte kurz, lang, kurz: Mittelwerte der Männer beim Weltfinale 2009, auf die Modellgröße 1,70 m umgerechnet (angenommen 1,85 m)
const{arm}=ATLAS,up=(a=165,o=18)=>({sh:[a,o,0],el:22}),SL={m:[2.30,2.59,2.15],f:[2.19,2.32,1.99]},SK=1.70/1.85,x1=-.02-SL.m[2]*SK,x2=x1-SL.m[1]*SK,x3=x2-SL.m[0]*SK,fu=(x,z,an=0,li=0)=>[x-.13,z,0,li,an],K={
l1:{b:[x3+.35,0,.885,-6,5],r:[11,0,0],fg:fu(x3,-.045,58),ld:[88,0,0,98,-8],ad:arm(-60,88),ag:arm(56,80)},
l1b:{b:[x3+1.10,0,.89,-3,5],r:[5,0,0],lg:[-14,0,0,52,32],ld:[54,0,0,50,-2],ad:arm(-46,88),ag:arm(44,84)},
l1c:{b:[x2-.22,0,.875,-4,4],r:[6,0,0],fd:fu(x2,.045,4),lg:[8,0,0,112,12],ad:arm(-34,86),ag:arm(32,86)},
s2:{b:[x2+.06,0,.865,0,4],r:[0,0,0],fd:fu(x2,.045,10),lg:[48,0,0,122,0],ad:arm(2,86),ag:arm(0,86)},
l2:{b:[x2+.37,0,.88,6,3],r:[-11,0,0],fd:fu(x2,.045,60),lg:[90,0,0,88,-8],ad:arm(58,80),ag:arm(-62,88)},
l2b:{b:[x2+1.22,0,.88,4,2],r:[-6,0,0],ld:[-18,0,0,56,32],lg:[58,0,0,44,-2],ad:arm(48,84),ag:arm(-48,88)},
l2c:{b:[x1-.27,0,.845,4,1],r:[-6,0,0],fg:fu(x1,-.045,0),ld:[4,0,0,108,12],ad:arm(34,86),ag:arm(-34,86)},
vor:{b:[x1+.05,0,.785,0,0],r:[0,0,0],fg:fu(x1,-.045,2),ld:[44,0,0,118,2],ad:arm(2,86),ag:arm(2,86)},
l3:{b:[x1+.37,0,.80,-6,-1],r:[10,0,0],fg:fu(x1,-.045,50),ld:[68,0,0,84,-8],ad:arm(-50,84),ag:arm(48,82)},
l3b:{b:[x1+.98,0,.805,-6,-3],r:[10,0,0],lg:[-16,0,0,62,24],ld:[56,-2,0,44,-4],ad:arm(-46,82),ag:arm(46,84)},
ste:{b:[0,0,0,-6,-5],r:[9,0,0],ld:[30,-3,0,13,-11],lg:[-8,0,0,74,18],st:['D',-.02],ad:arm(-42,80),ag:arm(42,85)},
abs:{b:[0,0,0,6,-1],r:[-9,-3,0],ld:[-15,-3,0,7,36],lg:[88,0,0,88,-6],st:['D',-.02],ad:arm(95,75),ag:arm(-48,85)},
fs:{b:[2.5,0,1.40,3,2],r:[-6,2,0],ld:[-22,2,0,62,24],lg:[74,2,0,56,0],ad:arm(85,40,20),ag:arm(-25,60,30)},
fh:{b:[2.5,0,1.40,0,-4],r:[0,-15,0],ld:[-16,5,0,66,20],lg:[-10,5,0,62,20],ad:up(170,22),ag:up(170,22)},
fl:{b:[1.7,0,1.34,-3,1],r:[4,-4,0],ld:[72,2,0,70,0],lg:[-20,2,0,40,20],ad:arm(-40,40,40),ag:up(150,20)},
fm:{b:[3.1,0,1.38,3,2],r:[-4,2,0],ld:[-4,3,0,45,10],lg:[88,2,0,52,0],ad:up(160,18),ag:arm(-20,40,45)},
kla:{b:[4.55,0,1.05,0,16],r:[0,30,0],ld:[108,4,0,26,-12],lg:[108,4,0,26,-12],ad:arm(105,12,8,0),ag:arm(105,12,8,0)},
lan:{b:[5.17,0,.47,0,16],r:[0,30,0],fd:[5.72,.1,0,0,-16,[0,1,.4]],fg:[5.72,-.1,0,0,-16,[0,1,.4]],ad:arm(70,10,10,0),ag:arm(70,10,10,0)}};
ATLAS.sprungSchritte=SL;ATLAS.sprungSkala=SK;const lauf=['l1','_l1b','_l1c','s2','l2','_l2b','_l2c','vor','l3','_l3b','ste','abs'],g={weg:1,an:['weit',{a:2.4,v:-9,m:[x3,x2,x1]}],fol:1,weit:.9},kl='Beide Beine schwingen nach vorn, der Oberkörper klappt dagegen.';
ATLAS.sprungHaltung=K;
// Dauer aus dem Hüftweg: überall gleiches Anlauftempo
const HX={ste:-.55,abs:.20},LD={},LK=['l1','l1b','l1c','s2','l2','l2b','l2c','vor','l3','l3b','ste','abs'],hx=k=>HX[k]??K[k].b[0];LK.forEach((k,i)=>{if(i)LD[k]=Math.round((hx(k)-hx(LK[i-1]))/3.9*1000)});LD.abs=300;
ATLAS.add({id:'weit',name:'Weitsprung',gr:'Sprung',seite:['Sprungbein','Sprungbeinseite','Schwungbeinseite'],
info:'Das Sprungbein muss in Sekundenbruchteilen ein Vielfaches des Körpergewichts abfangen und wieder abdrücken. Diese Belastung trifft fast nur eine Seite.',ps:K,
dur:{...LD,fs:700,fh:700,fl:480,fm:480,kla:650,lan:420},start:'l1',
tech:[{k:'sc',n:'Schrittsprung',seq:[...lauf,'fs','kla','lan'],...g},{k:'ha',n:'Hangsprung',seq:[...lauf,'fh','kla','lan'],...g},{k:'la',n:'Laufsprung',seq:[...lauf,'fl','fm','kla','lan'],...g}],
ph:{
l1:['Drittletzter Schritt: kurz','Vom Schwungbein auf das Sprungbein. Normaler schneller Sprintschritt, das Tempo ist fast am höchsten.',['Hüftstreckung|G|k|gmax ham|ilio|Drückt den Körper nach vorn.','Fußabdruck|G|k|calf|tib|Kurz und federnd.','Knie heben|D|k|ilio quad|gmax ham|Wie im Sprint, der Oberkörper richtet sich schon auf.','Rumpf stabilisieren|B|i|rect obl ere||Hält das Becken ruhig.']],
s2:['Stütz vor dem langen Schritt','Das Sprungbein stützt unter der Hüfte und bereitet den langen Schritt vor.',['Hüfte strecken|D|k|gmax ham|ilio|Zieht den Körper über den Fuß.','Knie stabil halten|D|e|quad|ham|Die Hüfte sinkt hier noch kaum.','Becken stabilisieren|D|i|gmed|add|Verhindert das seitliche Abkippen.','Fuß versteifen|D|e|calf|tib|Speichert Energie für den Abdruck.','Schwungbein durchziehen|G|k|ilio|gmax|Eng gefaltet nach vorn.']],
l2:['Vorletzter Schritt: lang','Vom Sprungbein auf das Schwungbein. Der längste der drei Schritte. In seiner Flugphase beginnt die Hüfte zu sinken.',['Kräftig nach vorn abdrücken|D|k|gmax ham|ilio|Mehr nach vorn als nach oben.','Fußabdruck|D|k|calf quad|tib|Vollständig, ohne zu springen.','Schwungbein weit vorführen|G|k|ilio quad|gmax ham|Schafft die Länge des Schritts.','Rumpf aufrichten|B|i|ere rect obl||Der Oberkörper kommt in die Senkrechte.']],
vor:['Absenken','Das Schwungbein stützt mit ganzer Sohle, hier ist die Hüfte am tiefsten. Das Tempo bleibt möglichst erhalten.',['Absenken kontrollieren|G|e|quad gmax|ham|Das Knie beugt sich etwas tiefer als beim Sprint.','Fuß abrollen|G|e|calf|tib|Der Kontakt ist länger als in den Schritten davor.','Sprungbein vorziehen|D|k|ilio|gmax|Bereitet einen schnellen, flachen Aufsatz vor.']],
l3:['Letzter Schritt: kurz','Vom Schwungbein auf den Balken. Flach und schnell, das Sprungbein ist früh am Boden, während die Hüfte wieder steigt.',['Flach abdrücken|G|k|gmax ham calf|ilio tib|Nach vorn schieben, nicht hochspringen.','Sprungbein schnell vorbringen|D|k|ilio quad|gmax ham|Das Knie bleibt tiefer als im Sprint.','Fuß aktiv zum Balken führen|D|k|ham gmax|quad ilio|Beginnt schon in der Luft.','Rumpf aufrecht halten|B|i|ere rect obl||Leichte Rücklage entsteht, weil die Beine vorauseilen.']],
ste:['Aufsetzen','Das Sprungbein setzt fast gestreckt mit ganzer Sohle auf und stemmt kurz.',['Stemmbelastung halten|D|e|quad|ham|Das Knie darf nur wenig nachgeben.','Hüfte nach vorn ziehen|D|k|ham gmax|ilio quad|Der Körper rollt schnell über den Fuß.','Becken stabilisieren|D|i|gmed|add|Größte Belastung der seitlichen Hüfte.','Fuß versteifen|D|e|calf|tib|Spannt die Achillessehne.','Schwungbein vorziehen|G|k|ilio|gmax|Eng gefaltet am Sprungbein vorbei.']],
abs:['Absprung','Hüfte, Knie und Fuß strecken sich, das Schwungbein stoppt waagerecht.',['Hüftstreckung|D|k|gmax ham|ilio|Drückt den Körper nach oben.','Knie- und Fußstreckung|D|k|quad calf|ham tib|Der Kontakt dauert nur etwas über eine Zehntelsekunde.','Schwungbein heben|G|k|ilio quad|gmax ham|Das abrupte Stoppen überträgt Schwung auf den Körper.','Rumpf aufrichten|B|i|ere rect obl||Der Oberkörper bleibt gerade.']],
fs:['Schritt in der Luft','Die Absprunghaltung wird lange gehalten, das Sprungbein bleibt hinten.',['Schwungbein halten|G|i|ilio quad|gmax ham|Hält den Oberschenkel oben.','Sprungbein zurücklassen|D|i|gmax ham|ilio|Dehnt die Hüftvorderseite.','Rumpf ruhig halten|B|i|rect obl ere||Bremst die Vorwärtsdrehung kaum, daher eher für kürzere Sprünge.']],
fh:['Hang','Beide Beine hängen hinter der Hüfte, die Arme sind oben. Die lange Haltung verlangsamt die Drehung nach vorn.',['Hüfte öffnen|B|i|gmax ham|ilio|Die Körpervorderseite wird gedehnt.','Rücken strecken|B|i|ere|rect|Leichte Bogenspannung für das spätere Klappen.','Arme oben halten|B|i|delta trap|lat|Verlängert den Körper.']],
fl:['Erster Luftschritt','Die Beine laufen in der Luft weiter und wechseln das erste Mal.',['Sprungbein vorführen|D|k|ilio quad|gmax ham|Mit gebeugtem Knie nach vorn.','Schwungbein zurückziehen|G|k|gmax ham|ilio quad|Lang nach hinten schwingen.','Arme kreisen|B|k|delta deltp|lat pec|Gleichen die Beinbewegung aus.']],
fm:['Zweiter Luftschritt','Das Schwungbein ist wieder vorn, das Sprungbein zieht nach.',['Bein vorführen|G|k|ilio quad|gmax ham|Bleibt für die Landung vorn.','Sprungbein nachziehen|D|k|ilio|gmax|Schließt zum anderen Bein auf.','Rumpf stabilisieren|B|i|rect obl ere||Hält das Gleichgewicht.']],
kla:['Landevorbereitung',kl,['Beine anheben|B|k|ilio quad|gmax ham|Die Beine sind fast gestreckt.','Oberkörper beugen|B|k|rect obl|ere|Das Klappen bringt die Füße weiter nach vorn.','Beweglichkeit hinten|B|e|ham|quad|Eine verkürzte Rückseite kostet hier Weite.','Arme nach vorn unten|B|k|lat pec|delta|Unterstützt das Anheben der Beine.']],
lan:['Landung','Die Fersen treffen zuerst in den Sand, die Knie geben nach und das Becken rutscht zu den Füßen.',['Landung abfangen|B|e|quad gmax|ham|Die Knie beugen sich weich.','Becken nach vorn ziehen|B|k|ham|quad|Verhindert das Zurückfallen.','Fuß abbremsen|B|e|tib|calf|Kontrolliert den Fersenkontakt.']]}});
}
