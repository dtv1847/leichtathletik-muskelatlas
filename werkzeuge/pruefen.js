// Prüft, ob jede Technik vollständig ist: Haltungen, Phasen, Muskelnamen, Anleitungen und Quellen.
// Aufruf: node werkzeuge/pruefen.js
global.window=global;const fs=require('fs'),D=require('path').join(__dirname,'..','disziplinen')+'/';let src='';for(const f of 'kern kugel sprint speer weit diskus huerden lang hindernis gehen drei hoch stab hammer'.split(' '))(0,eval)(fs.readFileSync(D+f+'.js','utf8'));
let n=0,tn=0;for(const d of ATLAS.D){for(const t of d.tech){tn++;t.key.forEach((k,i)=>{if(!t.p[k])console.log('Haltung fehlt',d.id,t.k,k);if(!t.hid[i]&&!d.ph[k])console.log('Phase fehlt',d.id,t.k,k)});if(t.hid[0])0}
 const used=new Set(d.tech.flatMap(t=>t.key));for(const k in d.ph){if(!used.has(k))0;n++;for(const m of d.ph[k].m){if(m.length!=6)console.log('Länge',d.id,k,m);if(!'DGB'.includes(m[1])||!m[2])console.log('Seite/Art',d.id,k,m);for(const x of (m[3]+' '+m[4]).split(' ').filter(Boolean))if(!ATLAS.M[x.split(':')[0]])console.log('Muskel?',d.id,k,x)}}
 if(!d.ph[d.start])console.log('start',d.id)}
console.log(ATLAS.D.length,'Disziplinen',tn,'Techniken',n,'Phasen')
;(0,eval)(fs.readFileSync(D+'anleitung.js','utf8'));let c=0;for(const d of ATLAS.D)for(const t of d.tech)t.key.forEach((k,i)=>{if(!t.hid[i]){const a=ATLAS.anleitung(d.id,k);if(!a||!a.w||a.p.length<3)console.log('Anleitung fehlt',d.id,k);else c++}});for(const d in ATLAS.messwerte)for(const m of ATLAS.messwerte[d])if(!ATLAS.quellen[m[2]])console.log('Quelle?',m);console.log('Anleitungen',c)
