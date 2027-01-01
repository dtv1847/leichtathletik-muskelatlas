{
const{arm,huerdeTief:H}=ATLAS,K={...H,
w1:{b:[0,0,0,4,8],r:[-9,5,0],ld:[-12,-3,0,10,34],lg:[90,0,0,95,-6],st:['D',-1.35],ad:arm(60,80),ag:arm(-50,85)},
w2:{b:[-.42,0,1.27,2,16],r:[-4,15,0],ld:[-8,5,0,66,25],fg:[-.10,0,0,.762,8],ad:arm(40,80,18),ag:arm(-15,80,18)},
w3:{b:[.02,0,1.25,0,22],r:[0,20,0],ld:[42,8,0,108,5],fg:[-.10,0,0,.762,34],ad:arm(5,75,25),ag:arm(10,75,25)},
w4:{b:[.62,0,1.40,-4,14],r:[8,8,0],ld:[84,3,0,74,0],fg:[-.10,0,0,.762,62],ad:arm(-40,75,16),ag:arm(50,75,16)},
w5:{b:[1.75,0,1.24,-2,6],r:[4,4,0],ld:[50,2,0,24,2],lg:[-14,2,0,60,22],ad:arm(-30,60,35),ag:arm(45,60,35)},
w6:{b:[0,0,0,2,8],r:[-3,5,0],ld:[18,-3,0,16,6],lg:[12,0,0,92,10],st:['D',2.95],ad:arm(-15,80,18),ag:arm(18,85,18)}};
ATLAS.add({id:'hindernis',name:'Hindernislauf',gr:'Lauf',seite:['Nachziehbein','Nachziehbein','Schwungbein'],
info:'35 Überquerungen in 3000 Metern, sieben davon am Wassergraben. Zur Laufausdauer kommen Sprünge und Landungen auf müden Beinen.',ps:K,
dur:{h2:135,h3:155,h4:90,h5:76,h6:95,w2:200,w3:135,w4:125,w5:195,w6:190},start:'w3',
tech:[{k:'w',n:'Wassergraben',seq:['w1','w2','w3','w4','w5','w6'],an:['graben',{h:.762}],frei:'ae',fol:1,weit:.3},{k:'h',n:'Hindernis',seq:['h1','h2','h3','h4','h5','h6'],an:['hindernis',{h:.762}],frei:'ae',fol:1}],
ph:{
w1:['Abdruck zum Balken','Der Abdruck geht nach vorn oben, das Tempo bleibt erhalten.',['Hüftstreckung|D|k|gmax ham|ilio|Kräftig, aber nicht zu hoch.','Fußstreckung|D|k|calf|tib|Gibt den letzten Impuls.','Knie heben|G|k|ilio quad|gmax ham|Der Fuß zielt auf die Oberkante des Balkens.']],
w2:['Aufsetzen auf dem Balken','Der Fuß setzt mit gebeugtem Knie weich auf, der Oberkörper bleibt tief.',['Aufsetzen abfedern|G|e|quad gmax|ham|Das Knie gibt nach, damit die Hüfte flach bleibt.','Gleichgewicht halten|G|i|gmed calf|add tib|Der Balken ist nur 12,7 cm breit.','Rumpf vorneigen|B|i|rect ere||Hält den Körperschwerpunkt tief.']],
w3:['Überrollen','Der Körper rollt tief über den Balken, der Fuß rollt über die Kante.',['Tiefe Beinhaltung|G|i|quad gmax|ham|Größte Kniebeugung unter Last.','Freies Bein vorziehen|D|k|ilio|gmax|Eng am Körper vorbei.','Becken stabilisieren|G|i|gmed|add|Kein seitliches Abkippen.']],
w4:['Abstoßen vom Balken','Das Bein streckt sich erst, wenn der Körper vor dem Balken ist.',['Hüftstreckung|G|k|gmax ham|ilio|Drückt nach vorn, nicht nach oben.','Kniestreckung|G|k|quad|ham|Lange Streckung bis zum Schluss.','Fußstreckung|G|k|calf|tib|Abdruck von der Balkenkante.','Knie vorführen|D|k|ilio quad|gmax ham|Bereitet die Landung vor.']],
w5:['Flug über das Wasser','Die Beine bleiben in Schrittstellung, die Arme halten das Gleichgewicht.',['Schrittstellung halten|B|i|ilio gmax||Vorderes und hinteres Bein halten sich die Waage.','Arme ausbreiten|B|i|delta deltp|lat pec|Stabilisiert den Flug.','Rumpf halten|B|i|rect obl ere||Leichte Vorlage bleibt erhalten.']],
w6:['Landung im flachen Wasser','Landung auf einem Bein im flachen Auslauf, der nächste Schritt folgt sofort.',['Landung abfangen|D|e|quad calf|ham tib|Höchste Einzelbelastung des Rennens.','Becken stabilisieren|D|i|gmed|add|Schützt Knie und Rücken.','Weiterlaufen|G|k|ilio|gmax|Das freie Bein zieht direkt durch.']],
h1:['Abdruck zum Hindernis','Wie bei der Hürde, aber mit mehr Sicherheitsabstand. Der Balken gibt nicht nach.',['Hüftstreckung|D|k|gmax ham|ilio|Etwas höher als beim Hürdensprint.','Fußstreckung|D|k|calf|tib|Vom Ballen.','Knie heben|G|k|ilio quad|gmax ham|Das Knie führt.']],
h2:['Schwungbein öffnen','Der Unterschenkel schwingt locker nach vorn.',['Kniestreckung|G|k|quad|ham|Ohne Hast.','Rückseite dehnen|G|e|ham gmax|ilio quad|Braucht Beweglichkeit auch bei Ermüdung.','Hüftbeuger gedehnt|D|e|ilio|gmax|Das Nachziehbein bleibt zunächst hinten.']],
h3:['Über dem Balken','Das Nachziehbein liegt seitlich angewinkelt.',['Nachziehbein abspreizen|D|k|gmed|add|Knie und Fuß müssen über den Balken.','Fuß anziehen|D|i|tib|calf|Schützt vor dem Hängenbleiben.','Schwungbein senken|G|k|gmax ham|ilio|Der Fuß sucht den Boden.','Rumpf halten|B|i|rect obl|ere|Weniger Vorlage als beim Hürdensprint.']],
h4:['Nachziehbein vorziehen','Das Knie zieht nach vorn, das Schwungbein sinkt.',['Knie nach vorn ziehen|D|k|ilio add|gmax gmed|Leitet den nächsten Schritt ein.','Schwungbein senken|G|k|gmax ham|ilio quad|Aktiv zum Boden.']],
h5:['Landung','Der Fuß landet unter der Hüfte.',['Landung stabilisieren|G|e|calf quad|tib ham|Federnd weiterlaufen.','Becken stabilisieren|G|i|gmed|add|Hält die Laufrichtung.','Knie vorziehen|D|k|ilio|gmax|Das Nachziehbein macht den nächsten Schritt.']],
h6:['Weiterlaufen','Zurück in den Laufrhythmus.',['Hüftstreckung|G|k|gmax ham|ilio|Sofort wieder Tempo aufnehmen.','Kniehub|D|k|ilio|gmax|Normaler Laufschritt.']]}});
}
