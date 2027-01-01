{
const{arm,sprungHaltung:W}=ATLAS,sh=(p,d)=>({...p,b:p.b.map((v,i)=>i?v:v+d),...(p.fd?{fd:p.fd.map((v,i)=>i?v:v+d),fg:p.fg.map((v,i)=>i?v:v+d)}:{})}),A1=5,A2=9;
const K={
d1:{b:[0,0,0,6,3],r:[-9,0,0],ld:[-15,-3,0,8,36],lg:[82,0,0,86,-6],st:['D',-.02]},
d2:{b:[2.35,0,1.17,-3,2],r:[4,2,0],ld:[72,0,0,92,0],lg:[-16,0,0,52,20]},
d3:{b:[0,0,0,-6,-1],r:[9,2,0],ld:[35,-3,0,12,-8],lg:[-10,0,0,76,15],st:['D',A1]},
d3b:{b:[0,0,0,0,3],r:[0,4,0],ld:[16,-3,0,44,-24],lg:[36,0,0,104,0],st:['D',A1]},
d4:{b:[0,0,0,6,3],r:[-9,2,0],ld:[-15,-3,0,8,36],lg:[90,0,0,88,-6],st:['D',A1]},
d5:{b:[7.0,0,1.14,4,3],r:[-6,3,0],lg:[84,0,0,78,-6],ld:[-18,0,0,70,22]},
d6:{b:[0,0,0,6,-2],r:[-9,2,0],lg:[36,-3,0,10,-8],ld:[-10,0,0,78,15],st:['G',A2]},
d6b:{b:[0,0,0,0,2],r:[0,4,0],lg:[16,-3,0,44,-24],ld:[36,0,0,104,0],st:['G',A2]},
d7:{b:[0,0,0,-6,0],r:[9,-2,0],lg:[-15,-3,0,8,36],ld:[90,0,0,88,-6],st:['G',A2]},
d8:{...sh(W.fh,8.75)},d8b:sh(W.kl0,8.02),d9:sh(W.kla,7.87),d10:sh(W.lan,7.5),d10b:sh(W.la2,7.5),d11:sh(W.rut,7.5),d11b:sh(W.au1,7.5),d12:sh(W.auf,7.5)};
const ein={d1:[70,-50],d2:[-42,45],d3:[-45,40],d3b:[5,0],d4:[70,-55],d5:[55,-50],d6:[42,-45],d6b:[0,5],d7:[-50,80]},dop={d1:[80,80],d2:[-20,-15],d3:[-58,-58],d3b:[-10,-10],d4:[88,88],d5:[-30,-30],d6:[-60,-60],d6b:[-10,-10],d7:[115,115]};
const mit=a=>Object.fromEntries(Object.entries(K).map(([k,p])=>[k,a[k]?{...p,ad:arm(a[k][0],70,14),ag:arm(a[k][1],70,14)}:p])),seq=['d1','d2','d3','_d3b','d4','d5','d6','_d6b','d7','d8','_d8b','d9','d10','_d10b','d11','_d11b','d12'],g={seq,an:['weit',{a:10.4}],fol:1,weit:.9,sand:'d10',frei:'a',flug:[['d1','d3'],['d4','d6'],['d7','d10']]};
ATLAS.add({id:'drei',name:'Dreisprung',gr:'Sprung',seite:['Hop-Bein','Hop-Bein-Seite','Gegenseite'],
info:'Hop und Step werden vom selben Bein abgesprungen, der Jump vom anderen. Bei den Zwischenlandungen wirken mit die höchsten Stoßkräfte der Leichtathletik.',ps:mit(ein),
dur:{d2:264,d3:266,d3b:70,d4:62,d5:236,d6:206,d6b:78,d7:64,d8:290,d8b:178,d9:131,d10:134,d10b:55,d11:115,d11b:420,d12:820},start:'d3',
tech:[{k:'e',n:'Einarmschwung',...g},{k:'d',n:'Doppelarmschwung',ps:mit(dop),...g}],
ph:{
d1:['Absprung Hop','Flacher Absprung vom Balken, das Tempo soll erhalten bleiben.',['Hüftstreckung|D|k|gmax ham|ilio|Mehr nach vorn als beim Weitsprung.','Knie- und Fußstreckung|D|k|quad calf|ham tib|Schnell und vollständig.','Schwungbein heben|G|k|ilio quad|gmax ham|Bleibt nur kurz oben.']],
d2:['Flug Hop','Die Beine wechseln in der Luft, das Sprungbein kreist nach vorn.',['Sprungbein vorholen|D|k|ilio quad|gmax ham|Weiter Kreis mit hoher Ferse.','Freies Bein zurückführen|G|k|gmax ham|ilio|Lang nach hinten.','Rumpf aufrecht halten|B|i|rect obl ere||Verhindert das Vorkippen.']],
d3:['Landung Hop','Das Bein greift aktiv von vorn nach hinten in den Boden.',['Stoß abfangen|D|e|quad gmax|ham|Hier wirkt kurz mehr als das Zehnfache des Körpergewichts.','Bein zurückziehen|D|k|ham gmax|ilio|Verkürzt das Bremsen.','Becken stabilisieren|D|i|gmed|add|Das Becken darf nicht abkippen.','Fuß versteifen|D|e|calf|tib|Aufsatz mit ganzer Sohle.','Freies Bein vorziehen|G|k|ilio quad|gmax ham|Holt Schwung für den Step.']],
d4:['Absprung Step','Direkt aus der Landung wieder abdrücken, das freie Knie schwingt hoch.',['Hüftstreckung|D|k|gmax ham|ilio|Das ermüdete Bein muss sofort wieder strecken.','Knie- und Fußstreckung|D|k|quad calf|ham tib|Kurzer Kontakt.','Freies Knie heben|G|k|ilio quad|gmax ham|Bis zur Waagerechten.']],
d5:['Flug Step','Die Schrittstellung wird lange gehalten. Meist der kürzeste und schwierigste Teil.',['Vorderes Bein halten|G|i|ilio quad|gmax ham|Oberschenkel waagerecht, Fuß angezogen.','Hinteres Bein offen lassen|D|i|gmax ham|ilio|Dehnt die Hüftvorderseite.','Rumpf halten|B|i|rect obl ere||Aufrecht bleiben.']],
d6:['Landung Step','Das andere Bein übernimmt die Last und setzt aktiv auf.',['Stoß abfangen|G|e|quad gmax|ham|Belastet jetzt die Gegenseite.','Bein zurückziehen|G|k|ham gmax|ilio|Greift den Boden.','Becken stabilisieren|G|i|gmed|add|Gleiche Aufgabe wie auf der anderen Seite.','Fuß versteifen|G|e|calf|tib|Spannt die Achillessehne.','Freies Bein vorziehen|D|k|ilio quad|gmax ham|Holt Schwung für den Jump.']],
d7:['Absprung Jump','Der letzte Absprung geht stärker nach oben.',['Hüftstreckung|G|k|gmax ham|ilio|Holt die verbliebene Höhe heraus.','Knie- und Fußstreckung|G|k|quad calf|ham tib|Vollständig bis zur Fußspitze.','Schwungbein heben|D|k|ilio quad|gmax ham|Unterstützt den Auftrieb.','Arme hochschwingen|B|k|delta trap|lat|Beim Doppelarmschwung besonders wirksam.']],
d8:['Flug Jump','Meist im Hang oder Schrittsprung.',['Hüfte öffnen|B|i|gmax ham|ilio|Verzögert die Drehung nach vorn.','Arme oben halten|B|i|delta trap|lat|Verlängert den Körper.','Rücken strecken|B|i|ere|rect|Leichte Bogenspannung.']],
d9:['Landevorbereitung','Beide Beine schwingen nach vorn.',['Beine anheben|B|k|ilio quad|gmax ham|Fast gestreckt.','Oberkörper beugen|B|k|rect obl|ere|Klappt den Beinen entgegen.','Beweglichkeit hinten|B|e|ham|quad|Begrenzt, wie weit die Füße nach vorn kommen.']],
d10:['Fersen im Sand','Die Fersen treffen weit vor dem Körper zuerst in den Sand. Gemessen wird bis zum hintersten Abdruck.',['Beine vorn halten|B|i|ilio quad|gmax ham|Die Füße sinken möglichst spät.','Fußspitzen anziehen|B|i|tib|calf|So trifft die Ferse zuerst.','Rumpf vorgebeugt halten|B|i|rect obl|ere|Hält den Schwerpunkt vor dem Gesäß.']],
d11:['Hineinrutschen','Die Knie geben sofort nach, das Becken rutscht nach vorn in die Spur der Fersen.',['Landung abfangen|B|e|quad gmax|ham|Weich in die Knie.','Becken nach vorn ziehen|B|k|ham|quad|Über die Fersen hinweg.','Oberkörper vorn halten|B|i|rect obl ilio|ere|Verhindert das Zurückfallen.']],
d12:['Nach vorn aufstehen','Der Schwung trägt den Körper über die Füße. Die Grube wird nach vorn oder zur Seite verlassen, nie nach hinten.',['Knie und Hüfte strecken|B|k|quad gmax|ham ilio|Der Körper richtet sich über den Füßen auf.','Rumpf aufrichten|B|k|ere|rect|Erst wenn das Gewicht vorn ist.','Gleichgewicht halten|B|i|calf tib gmed||Der Sand gibt nach.']]}});
}
