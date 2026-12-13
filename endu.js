
(function(){
'use strict';
var ROOT=document.getElementById('endu');
var $=function(s,r){return (r||ROOT).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||ROOT).querySelectorAll(s))};

/* ---------- Plan ---------- */
var WEEKS=[
{w:1,name:'Einstieg',
 cardio:[
  {id:'1a',kind:'4x4',title:'Intervalle 6 × 1 Min',blocks:6,wsec:60,rsec:120,lo:85,hi:92,hard:true,info:'Einstieg mit kurzen Blöcken, wie im Tactical-Barbell-Einstieg: 1 Min kräftig, 2 Min locker. Der Puls hinkt hinterher, nach Watt und Gefühl fahren (8 von 10).'},
  {id:'1b',kind:'z2',title:'Locker 35 Min',mins:35,lo:60,hi:70,info:'Gesprächstempo auf BikeErg oder Rudergerät.'}],
 plyo:{id:'1p',title:'Plyo Einstieg',ex:[
  {n:'Pogo-Hops',sets:3,reps:'15',rest:45,cue:'Knie fast gestreckt, kurzer Bodenkontakt.'},
  {n:'Squat Jumps ohne Gewicht',sets:3,reps:'5',rest:60,cue:'Weich landen, Hüfte nach hinten.'},
  {n:'Standweitsprung',sets:3,reps:'3',rest:90,cue:'Landung 2 Sekunden halten.'},
  {n:'Box Jumps',sets:3,reps:'3',rest:90,cue:'Beidbeiniger Absprung, weich auf der Box landen, aufrecht stehen und herunter steigen, nicht abspringen. Lieber eine niedrige Box.'},
  {n:'Gerätesprint',dev:1,sets:6,reps:'8 s',rest:90,cue:'Dämpfer 6, maximal antreten, danach locker treten.'}]}},
{w:2,name:'Aufbau',
 cardio:[
  {id:'2a',kind:'4x4',title:'Intervalle 5 × 90 Sek',blocks:5,wsec:90,rsec:150,lo:86,hi:93,hard:true,info:'Blöcke werden länger. 90 s hart, 2,5 Min locker. Gleiche Watt wie letzte Woche halten oder leicht steigern.'},
  {id:'2b',kind:'z2',title:'Locker 40 Min',mins:40,lo:60,hi:70,info:'Gleichmäßig, Kadenz um 90.'}],
 plyo:{id:'2p',title:'Plyo Aufbau',ex:[
  {n:'Pogo-Hops',sets:3,reps:'20',rest:45,cue:'Kurzer Bodenkontakt, aufrecht.'},
  {n:'Squat Jumps ohne Gewicht',sets:4,reps:'5',rest:60,cue:'Weich landen.'},
  {n:'Standweitsprung',sets:4,reps:'3',rest:90,cue:'Landung halten, sauber.'},
  {n:'Skater-Bounds',sets:3,reps:'5 je Seite',rest:60,cue:'Seitlich abspringen, Landung stabil.'},
  {n:'Box Jumps',sets:4,reps:'3',rest:90,cue:'Höhe nur so weit steigern, wie die Landung leise und sauber bleibt. Herunter steigen.'},
  {n:'Gerätesprint',dev:1,sets:8,reps:'8 s',rest:75,cue:'Dämpfer 6, maximal.'}]}},
{w:3,name:'Spitze',
 cardio:[
  {id:'3a',kind:'4x4',title:'Intervalle 4 × 2 Min',blocks:4,wsec:120,rsec:180,lo:88,hi:94,hard:true,info:'2 Min kräftig, 3 Min locker, so wie die Indoor Power Intervals. Mit Pause nicht sparen, jeder Block soll mit frischen Beinen starten.'},
  {id:'3b',kind:'z2',title:'Locker 45 Min',mins:45,lo:60,hi:70,info:'Lange, lockere Einheit.'}],
 plyo:{id:'3p',title:'Plyo Spitze',ex:[
  {n:'Pogo-Hops',sets:3,reps:'20',rest:45,cue:'Schnell und leicht.'},
  {n:'Squat Jumps ohne Gewicht',sets:4,reps:'6',rest:60,cue:'Maximal hoch, weich landen.'},
  {n:'Standweitsprung',sets:5,reps:'3',rest:90,cue:'Weit, Landung halten.'},
  {n:'Skater-Bounds',sets:4,reps:'5 je Seite',rest:60,cue:'Stabil landen.'},
  {n:'Box Jumps',sets:5,reps:'3',rest:90,cue:'Maximal hoch springen, Box niedrig bis mittel. Herunter steigen.'},
  {n:'Gerätesprint',dev:1,sets:8,reps:'10 s',rest:90,cue:'Dämpfer 6, maximal.'}]}},
{w:4,name:'Entlastung',
 cardio:[
  {id:'4a',kind:'4x4',title:'Intervalle 4 × 3 Min',blocks:4,wsec:180,rsec:180,lo:88,hi:94,hard:true,info:'Vorstufe zum klassischen 4×4. Wenn das gut läuft, folgt danach 3 × 4 Min und dann 4 × 4 Min (90–95 %).'},
  {id:'4b',kind:'z2',title:'Locker 30 Min',mins:30,lo:60,hi:70,info:'Kurz und locker.'}],
 plyo:{id:'4p',title:'Plyo Entlastung',ex:[
  {n:'Pogo-Hops',sets:2,reps:'15',rest:45,cue:'Locker und leicht.'},
  {n:'Squat Jumps ohne Gewicht',sets:2,reps:'5',rest:60,cue:'Weich landen.'},
  {n:'Standweitsprung',sets:3,reps:'3',rest:90,cue:'Sauber.'},
  {n:'Box Jumps',sets:3,reps:'3',rest:90,cue:'Locker, niedrige Box, herunter steigen.'},
  {n:'Gerätesprint',dev:1,sets:5,reps:'8 s',rest:90,cue:'Dämpfer 6, maximal.'}]}}
];

/* ---------- Geräte und Auswahl ---------- */
var MODES=[
 {id:'bike',n:'BikeErg',env:'in',legs:2,back:1,sh:0,tip:{int:'Dämpfer 4, Kadenz 90+, Sitz auf Hüfthöhe.',z2:'Dämpfer 3–4, Kadenz um 90, Gesprächstempo.',short:'Dämpfer 5–6, hohe Watt, Kadenz 100+.',spr:'Dämpfer 6, 8–10 s maximal antreten, danach locker treten.'}},
 {id:'row',n:'Rudergerät',env:'in',legs:2,back:3,sh:1,tip:{int:'Dämpfer 3–5, etwa 22–26 Schläge pro Minute, Technik vor Tempo. Wird der Rücken müde, auf das BikeErg wechseln.',z2:'Dämpfer 3–4, etwa 18–20 Schläge pro Minute.',short:'Dämpfer 4–5, kurze harte Schläge.',spr:'Dämpfer 4–5, 8–10 s maximal, Technik sauber halten.'}},
 {id:'air',n:'Airbike',env:'in',legs:2,back:1,sh:2,tip:{int:'Intensität über Kadenz und Watt steuern, Arme und Beine arbeiten mit. In den Pausen nur locker mit den Beinen.',z2:'Locker, vor allem mit den Beinen.',short:'30 s hart mit Armen und Beinen, 30 s locker.',spr:'8–10 s maximal mit Armen und Beinen, volle Pause.'}},
 {id:'tread',n:'Laufband',env:'in',legs:3,back:1,sh:0,tip:{int:'Steigung 1 %. Tempo nach Minute 1 an den Puls anpassen. Der Aufprall ist hoch, deshalb nicht vor Beintagen.',z2:'Steigung 1 %, Gesprächstempo.',short:'Hohes Tempo, in den Pausen gehen.',spr:'Sprints lieber auf Rad oder Rudergerät.'}},
 {id:'swim',n:'Schwimmen',env:'in',legs:0,back:1,sh:3,noHr:true,tip:{int:'Der Puls wird im Wasser nicht verlässlich übertragen. Nach Gefühl: harte Blöcke 8 von 10, Pausen locker. Gut vor Beintagen, vor Bank und Schulterdrücken eher nicht.',z2:'Gleichmäßig, Gesprächstempo, Atmung locker.',short:'Kurze harte Bahnen, danach locker ausschwimmen.',spr:'Kurze Sprints, volle Pause.'}},
 {id:'run',n:'Laufen',env:'out',legs:3,back:1,sh:0,tip:{int:'Flach oder leicht ansteigend, vorher 10 Min locker. Der Puls steigt langsam, Tempo nach Gefühl und Puls anpassen. Der Aufprall ist hoch, deshalb nicht vor Beintagen.',z2:'Gesprächstempo, weicher Untergrund wenn möglich.',short:'30 s schnell, 30 s locker traben.',spr:'20–30 m Sprints, volle Pause.'}},
 {id:'cyc',n:'Rad draußen',env:'out',legs:2,back:1,sh:0,tip:{int:'Gleichmäßige Steigung oder flach, Kadenz 85–95. Im Winter auf Licht, Nässe und Glätte achten.',z2:'Gleichmäßig, Gesprächstempo.',short:'30 s hart, 30 s locker.',spr:'Kurze Sprints nur auf freier Strecke.'}},
 {id:'hill',n:'Hügel',env:'out',legs:3,back:1,sh:0,tip:{int:'Block bergauf, Pause bergab oder im Gehen zurück. Beim Abwärtsgehen auf die Knie achten.',z2:'Zügiges Bergaufgehen, Gesprächstempo.',short:'10–12 s Bergsprint, langsam zurück.',spr:'10 s Bergsprints, volle Pause beim Zurückgehen.'}}
];
function modeBy(id){return MODES.filter(function(m){return m.id===id})[0]||MODES[0]}
function tipFor(m,s){return m.tip[s.kind==='z2'?'z2':(s.kind==='3030'?'short':'int')]}
function mm(sec){var m=sec/60;return (m%1?m.toFixed(1).replace('.',','):String(m))+' Min'}
var DAYS=[['none','Kein Kraft'],['sq','Kniebeuge'],['bp','Bank'],['dl','Kreuzheben'],['ohp','Schulterdrücken']];
var RT=['passt','geht','eher nicht'];

/* ---------- Krafttage aus der Wendler-App ---------- */
var W2D={sq:'sq',bp:'bp',dl:'dl',oh:'ohp'};
function ymdOf(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function lname(id){var d=DAYS.filter(function(x){return x[0]===id})[0];return d?d[1]:'Kein Kraft'}
function autoDays(){
 var w=window.enduW&&window.enduW();if(!w||!S.auto||!w.order||!w.order.length)return null;
 var map={};(w.hist||[]).forEach(function(h){map[h.d]=W2D[h.l]||'none'});
 var now=new Date(),k=0,n=w.order.length;
 for(var i=0;i<21;i++){
  var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),key=ymdOf(d);
  if(map[key])continue;
  if(i>=0&&S.tdays.indexOf(d.getDay())>=0){map[key]=W2D[w.order[(w.day+k)%n]]||'none';k++}
 }
 function at(off){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+off);return map[ymdOf(d)]||'none'}
 return {prev:at(-1),today:at(0),next:at(1)};
}
function curDays(){var a=autoDays();return a?{prev:a.prev,next:a.next,today:a.today,auto:true}:{prev:S.prev,next:S.next,today:'none',auto:false}}
function rate(m,hard){
 var r=0;
 var cd=curDays();[cd.prev,cd.next,cd.today].forEach(function(d){
  if(d==='sq'||d==='dl'){if(m.legs>=3)r=Math.max(r,2);else if(m.legs===2)r=Math.max(r,1)}
  if(d==='dl'&&m.back>=3)r=Math.max(r,2);
  if(d==='bp'||d==='ohp'){if(m.sh>=3)r=Math.max(r,2);else if(m.sh===2)r=Math.max(r,1)}
 });
 return hard?r:Math.min(r,1);
}
var OUTDOOR={
 '1p':[{n:'Pogo-Hops',sets:3,reps:'15',rest:45,cue:'Knie fast gestreckt, kurzer Bodenkontakt.'},{n:'Standweitsprung',sets:3,reps:'3',rest:90,cue:'Landung 2 Sekunden halten.'},{n:'Sprint 20 m',sets:6,reps:'1',rest:90,cue:'Zügig, etwa 90 % Tempo, zurück gehen.'}],
 '2p':[{n:'Pogo-Hops',sets:3,reps:'20',rest:45,cue:'Kurzer Bodenkontakt, aufrecht.'},{n:'Squat Jumps ohne Gewicht',sets:4,reps:'5',rest:60,cue:'Weich landen.'},{n:'Standweitsprung',sets:4,reps:'3',rest:90,cue:'Landung halten, sauber.'},{n:'Skater-Bounds',sets:3,reps:'5 je Seite',rest:60,cue:'Seitlich abspringen, stabil landen.'},{n:'Sprint 30 m',sets:6,reps:'1',rest:120,cue:'Schnell, aber locker, volle Pause.'}],
 '3p':[{n:'Pogo-Hops',sets:3,reps:'20',rest:45,cue:'Schnell und leicht.'},{n:'Skater-Bounds',sets:4,reps:'5 je Seite',rest:60,cue:'Stabil landen.'},{n:'Standweitsprung',sets:5,reps:'3',rest:90,cue:'Weit, Landung halten.'},{n:'Sprint 30 m',sets:6,reps:'1',rest:120,cue:'Maximal, volle Pause.'},{n:'Hügelsprint',sets:6,reps:'10 s',rest:120,cue:'Steigung moderat, maximal antreten, zurück gehen.'}],
 '4p':[{n:'Pogo-Hops',sets:2,reps:'15',rest:45,cue:'Locker und leicht.'},{n:'Standweitsprung',sets:3,reps:'3',rest:90,cue:'Sauber.'},{n:'Sprint 20 m',sets:5,reps:'1',rest:90,cue:'Zügig, etwa 90 % Tempo.'}]
};

var CSN=['Einstieg','Aufbau','Länger','3 Minuten','Klassisch 4×4','Mehr Volumen','Mehr Leistung'];
var CST=[WEEKS[0].cardio[0],WEEKS[1].cardio[0],WEEKS[2].cardio[0],WEEKS[3].cardio[0],
 {id:'5a',kind:'4x4',title:'Intervalle 4 × 4 Min',blocks:4,wsec:240,rsec:180,lo:90,hi:95,hard:true,info:'Das klassische 4×4: 4 Min kräftig, 3 Min locker. Gleichmäßig beginnen, den Puls in den letzten zwei Minuten in den Zielbereich bringen.'},
 {id:'6a',kind:'4x4',title:'Intervalle 5 × 4 Min',blocks:5,wsec:240,rsec:180,lo:90,hi:95,hard:true,info:'Ein Block mehr, mehr Zeit nahe der VO2max. Die Pause nicht verkürzen.'},
 {id:'7a',kind:'4x4',title:'Intervalle 5 × 4 Min, 5 % mehr Watt',blocks:5,wsec:240,rsec:180,lo:90,hi:95,hard:true,info:'Gleiche Blöcke wie zuletzt, aber etwa 5 % mehr Watt. Bleibt der Puls im Ziel, ist die Stufe geschafft. Danach Watt weiter in kleinen Schritten steigern.'}];
var ZMIN=[35,40,45,50,55,60];
function zsess(i){var m=ZMIN[Math.max(0,Math.min(ZMIN.length-1,i))];return {id:'z'+m,kind:'z2',title:'Locker '+m+' Min',mins:m,lo:60,hi:70,info:'Gesprächstempo, Puls im Band. Klappt es, wird die lockere Einheit beim nächsten Mal 5 Min länger (bis 60 Min).'}}
var PSN=['Einstieg','Aufbau','Spitze','Reaktiv','Einbeinig'];
var PST=[WEEKS[0].plyo,WEEKS[1].plyo,WEEKS[2].plyo,
 {id:'4p',title:'Plyo Reaktiv',ex:[
  {n:'Pogo-Hops',sets:2,reps:'20',rest:45,cue:'Schnell und leicht, kurzer Bodenkontakt.'},
  {n:'Squat Jumps ohne Gewicht',sets:4,reps:'5',rest:60,cue:'Maximal hoch, weich landen.'},
  {n:'Drop Jumps',sets:4,reps:'3',rest:90,cue:'Von der Box heruntersteigen, nach der Landung sofort hochspringen, kurzer Bodenkontakt. Nicht abspringen, sondern hinunter steigen.'},
  {n:'Skater-Bounds',sets:3,reps:'5 je Seite',rest:60,cue:'Stabil landen.'},
  {n:'Box Jumps',sets:3,reps:'3',rest:90,cue:'Maximal hoch, auf der Box aufrecht stehen, herunter steigen.'},
  {n:'Gerätesprint',dev:1,sets:8,reps:'8 s',rest:90,cue:'Dämpfer 6, maximal.'}]},
 {id:'5p',title:'Plyo Einbeinig',ex:[
  {n:'Pogo-Hops',sets:2,reps:'15',rest:45,cue:'Locker und schnell.'},
  {n:'Einbeinige Hops',sets:3,reps:'4 je Seite',rest:75,cue:'Auf einem Bein hüpfen, Landung 2 Sekunden stabil halten.'},
  {n:'Bounding',sets:3,reps:'6 Schritte',rest:90,cue:'Weite, kraftvolle Sprungschritte, aufrecht.'},
  {n:'Drop Jumps',sets:4,reps:'3',rest:90,cue:'Von der Box heruntersteigen, sofort hochspringen.'},
  {n:'Box Jumps',sets:4,reps:'3',rest:90,cue:'Höhere Box nur, wenn die Landung leise bleibt. Herunter steigen.'},
  {n:'Gerätesprint',dev:1,sets:8,reps:'10 s',rest:90,cue:'Dämpfer 6, maximal.'}]}];
OUTDOOR['4p']=[{n:'Pogo-Hops',sets:2,reps:'20',rest:45,cue:'Schnell und leicht.'},{n:'Standweitsprung',sets:4,reps:'3',rest:90,cue:'Weit, Landung halten.'},{n:'Skater-Bounds',sets:3,reps:'5 je Seite',rest:60,cue:'Stabil landen.'},{n:'Sprint 30 m',sets:6,reps:'1',rest:120,cue:'Maximal, volle Pause.'}];
OUTDOOR['5p']=[{n:'Pogo-Hops',sets:2,reps:'15',rest:45,cue:'Locker und schnell.'},{n:'Einbeinige Hops',sets:3,reps:'4 je Seite',rest:75,cue:'Landung 2 Sekunden stabil halten.'},{n:'Bounding',sets:3,reps:'6 Schritte',rest:90,cue:'Weite, kraftvolle Sprungschritte.'},{n:'Sprint 30 m',sets:6,reps:'1',rest:120,cue:'Maximal, volle Pause.'}];
/* ---------- Plyo-Rotation (Typ A/B/C, Vier-Wochen-Zyklus) ---------- */
var RTYPES=[{t:'A',n:'Vertikal'},{t:'B',n:'Horizontal'},{t:'C',n:'Seitlich'}];
var RWN=['Aufbau 1','Aufbau 2','Aufbau 3','Entlastung'];
var RLN=['Basis','Aufbau','Reaktiv'];
function X(n,s,reps,cps,rest,cue,o){return Object.assign({n:n,s:s,reps:reps,cps:cps,rest:rest,cue:cue},o||{})}
var R_POGO=X('Pogo-Hops',[2,2,2,2],'10',10,45,'Knie fast gestreckt, kurzer Bodenkontakt, locker und schnell. Nicht maximal hoch, sondern kurz auf dem Boden.');
var R_SQ=X('Squat Jumps ohne Gewicht',[1,2,2,0],'5',5,60,'Maximal hoch mit Armschwung, weich landen, Hüfte nach hinten.');
var ROTX={
 A:[
  X('Leiter-Hops',[1,2,2,0],'1 Lauf',8,60,'Beidbeinig in jedes Feld, kurzer Bodenkontakt, Blick nach vorn. Locker und schnell.',{fast:1,need:'ladder',alt:X('Ankle-Hops vorwärts',[1,2,2,0],'8',8,60,'Aus dem Sprunggelenk hüpfen, Knie fast gestreckt, über etwa 5 m vorwärts. Schnell und leicht.')}),
  X('Star-Jump',[2,2,2,1],'5',5,60,'Aus der Hocke hochspringen, in der Luft Arme und Beine spreizen, mit geschlossenen Füßen weich landen.'),
  X('Knie-Tuck-Jump',[0,2,2,0],'4',4,75,'Hoch springen, Knie in der Luft zur Brust ziehen, leise landen.'),
  X('Split-Jump',[1,1,2,0],'4 je Seite',8,75,'Ausfallschritt-Position, hochspringen, Beine in der Luft wechseln, weich landen.'),
  X('Box Jumps',[2,2,2,1],'3',3,90,'Beidbeiniger Absprung, weich auf der Box landen, aufrecht stehen und herunter steigen, nicht abspringen. Lieber eine niedrige Box.',{need:'box'}),
  X('Doppel-Hops in Serie',[0,1,2,0],'5',5,75,'Fünf beidbeinige Hops hintereinander, jeder so hoch wie möglich, kurzer Kontakt.',{lvl:2}),
  X('Drop Jumps',[0,1,1,0],'3',3,90,'Von der Stufe heruntersteigen, nach der Landung sofort hochspringen, kurzer Bodenkontakt. Nicht abspringen, sondern hinunter steigen.',{lvl:3,need:'step',stp:1})
 ],
 B:[
  X('Galloping',[2,2,3,0],'10',10,60,'Galoppsprünge vorwärts über etwa 15 m, ein Bein bleibt vorn, dann wechseln. Rhythmisch und locker.',{fast:1}),
  X('Ankle Flip',[1,2,2,0],'5 je Seite',10,60,'Im Laufschritt: Ferse zum Gesäß, schnell über das Sprunggelenk abrollen, kurzer Kontakt.',{fast:1}),
  X('Standweitsprung',[2,3,4,2],'3',3,90,'Maximal weit, Landung 2 Sekunden halten.'),
  X('Alternate-Leg Bound',[0,1,1,0],'6',6,90,'Weite Sprungschritte im Wechsel links und rechts, aufrecht, über etwa 20 m.',{lvl:2}),
  X('Einbeinige Hops',[0,1,1,0],'4 je Seite',8,75,'Auf einem Bein hüpfen, Landung 2 Sekunden stabil halten.',{lvl:3})
 ],
 C:[
  X('Leiter seitlich',[1,2,2,0],'1 Lauf',8,60,'Seitlich Feld für Feld, schnelle Füße, Oberkörper ruhig.',{fast:1,need:'ladder',alt:X('Diagonal-Hops',[1,2,2,0],'6',6,60,'Beidbeinig diagonal vor und zurück über zwei Linien, kurz und schnell.')}),
  X('Side-Hops',[1,2,2,0],'8',8,60,'Beidbeinig seitlich über eine Linie hin und her, kurzer Kontakt.',{fast:1}),
  X('Skater-Bounds',[2,2,3,1],'5 je Seite',10,60,'Seitlich abspringen, Landung stabil halten.'),
  X('Einbeinige Seit-Hops',[0,1,1,0],'4 je Seite',8,75,'Auf einem Bein seitlich hüpfen, Landung 2 Sekunden stabil halten.',{lvl:2}),
  X('Side-Hop mit Sprint',[0,1,1,0],'3 je Seite',6,90,'Seitlich hüpfen, sofort 5–10 m antreten.',{lvl:3})
 ]
};
var ROTT={
 slam:X('Overhead-Slam',[2,3,3,2],'5',0,60,'Ball über den Kopf, mit ganzem Körper auf den Boden schmettern. Rücken lang.',{ball:1}),
 rot:X('Rotationswurf seitlich',[2,3,3,2],'4 je Seite',0,60,'Gegen eine stabile Wand oder in den Rebounder. Drehung aus Hüfte und Rumpf, Arme führen nur.',{ball:1}),
 scoop:X('Scoop Toss',[0,2,3,0],'4 je Seite',0,75,'Von unten seitlich nach vorne oben schleudern, Beine drücken mit.',{ball:1}),
 step:X('Wurf mit Schritt',[0,2,3,0],'4 je Seite',0,75,'Schritt nach vorne, Hüfte dreht ein, Ball weit nach vorne schleudern.',{ball:1,lvl:2})
};
var ROTTT={A:['slam','rot'],B:['slam','rot','scoop'],C:['slam','rot','step']};
function rotPlan(){fixProg();var r=RTYPES[S.pri];return {id:'r'+r.t,title:'Plyo '+r.t+' · '+r.n,rot:true,t:r.t}}
function rotSprint(out,T){
 var w=S.prw,l=S.prl;
 if(!out)return {spr:1,n:'Gerätesprint',dev:1,sets:[4,5,6,3][w-1],reps:['6 s','6 s','8 s','6 s'][w-1],rest:90,cue:''};
 if(T==='C'&&l>=2&&(w===2||w===3))return {spr:1,n:'Hügelsprint',sets:w===2?4:5,reps:'10 s',rest:120,cue:'Steigung moderat, maximal antreten, zurück gehen.'};
 return {spr:1,n:w===3?'Sprint 30 m':'Sprint 20 m',sets:[4,5,4,3][w-1],reps:'1',rest:w===3?120:90,cue:w===3?'Schnell, aber locker, volle Pause.':'Zügig, etwa 90 % Tempo, zurück gehen.'};
}
function rotList(out){
 fixProg();
 var w=S.prw,l=S.prl,T=RTYPES[S.pri].t,L=[];
 function put(x){
  if(x.lvl&&l<x.lvl)return;
  var e=x;
  if(x.need){var has=!out&&((x.need==='ladder'&&S.ladder.on)||(x.need==='box'&&S.box.on)||(x.need==='step'&&S.step.on));if(!has){if(x.alt)e=x.alt;else return}}
  var sets=e.s[w-1];if(!sets)return;
  L.push(Object.assign({},e,{sets:sets,reps:Array.isArray(e.reps)?e.reps[w-1]:e.reps}));
 }
 put(R_POGO);
 ROTX[T].filter(function(x){return x.fast}).forEach(put);
 L.push(rotSprint(out,T));
 ROTX[T].filter(function(x){return !x.fast}).forEach(put);
 put(R_SQ);
 if(S.ball.on)ROTTT[T].forEach(function(k){
  var e=ROTT[k];if(e.lvl&&l<e.lvl)return;var sets=e.s[w-1];if(!sets)return;
  var m=S.ball.type==='slam'&&SLAMMAP[e.n];
  L.push(Object.assign({},e,m||{},{sets:sets}));
 });
 return L;
}
function progRot(ok){
 fixProg();
 if(isDL())return 'Deload-Woche: Typ, Woche und Niveau bleiben, wie sie sind.';
 var T=RTYPES[S.pri].t;
 if(!ok)return 'Typ '+T+' in Woche '+S.prw+' wird wiederholt. Für den Fortschritt: alle Sätze und Beine nicht müde.';
 S.pri=(S.pri+1)%3;var msg='';
 if(S.prw<4){S.prw++}else{S.prw=1;if(S.prl<3){S.prl++;msg=' Zyklus geschafft: Niveau '+S.prl+' ('+RLN[S.prl-1]+').'}else msg=' Zyklus geschafft, das Niveau bleibt auf dem Maximum.'}
 return 'Gut. Als Nächstes: Typ '+RTYPES[S.pri].t+' ('+RTYPES[S.pri].n+'), Woche '+S.prw+' von 4.'+msg;
}
var BALLX=[
 [{n:'Overhead-Slam',ball:1,sets:3,reps:'5',rest:60,cue:'Ball über den Kopf, mit ganzem Körper auf den Boden schmettern. Rücken lang.'},
  {n:'Rotationswurf seitlich',ball:1,sets:3,reps:'4 je Seite',rest:60,cue:'Gegen eine stabile Wand oder in den Rebounder. Drehung aus Hüfte und Rumpf, Arme führen nur.'}],
 [{n:'Overhead-Slam',ball:1,sets:3,reps:'6',rest:60,cue:'Maximal schnell, dann Ball aufnehmen.'},
  {n:'Rotationswurf seitlich',ball:1,sets:4,reps:'4 je Seite',rest:60,cue:'Hüfte zuerst, dann Rumpf, dann Arme. Maximal schnell.'}],
 [{n:'Overhead-Slam',ball:1,sets:4,reps:'6',rest:60,cue:'Maximal schnell.'},
  {n:'Rotationswurf seitlich',ball:1,sets:4,reps:'5 je Seite',rest:60,cue:'Aus der Hüfte werfen, hintere Ferse dreht mit.'},
  {n:'Scoop Toss',ball:1,sets:3,reps:'4 je Seite',rest:75,cue:'Von unten seitlich nach vorne oben schleudern, Beine drücken mit.'}],
 [{n:'Overhead-Slam',ball:1,sets:3,reps:'6',rest:60,cue:'Maximal schnell.'},
  {n:'Rotationswurf seitlich',ball:1,sets:4,reps:'5 je Seite',rest:60,cue:'Maximal schnell, Landung stabil.'},
  {n:'Scoop Toss',ball:1,sets:3,reps:'5 je Seite',rest:75,cue:'Kraft aus Beinen und Hüfte.'},
  {n:'Wurf mit Schritt',ball:1,sets:3,reps:'4 je Seite',rest:75,cue:'Schritt nach vorne, Hüfte dreht ein, Ball wie beim Ballwurf nach vorne schleudern.'}],
 [{n:'Rotationswurf seitlich',ball:1,sets:4,reps:'5 je Seite',rest:60,cue:'Maximal schnell, aus dem Stand mit Schritt aus der Hüfte.'},
  {n:'Scoop Toss',ball:1,sets:4,reps:'5 je Seite',rest:75,cue:'Kraftvoll von unten.'},
  {n:'Wurf mit Schritt',ball:1,sets:4,reps:'4 je Seite',rest:75,cue:'Explosiv, Landung stabil.'},
  {n:'Rotationssprung',ball:0,sets:3,reps:'4 je Seite',rest:75,cue:'Beidbeinig hochspringen, in der Luft eine Viertelsdrehung, stabil landen.'}]
];
var SLAMMAP={'Rotationswurf seitlich':{n:'Rotations-Slam',cue:'Seitlich ausholen, mit Hüftdrehung diagonal neben dich auf den Boden schmettern. Aufrecht bleiben, die Drehung kommt aus der Hüfte.'},'Scoop Toss':{n:'Scoop-Slam',cue:'Von unten seitlich nach oben schwingen, dann mit Hüftdrehung neben dich in den Boden schmettern.'},'Wurf mit Schritt':{n:'Wurf mit Schritt',cue:'Schritt nach vorne, Hüfte dreht ein, Ball weit nach vorne werfen. Am besten draußen auf Gras, danach holen.'}};
var BALLKG=[4,5,7,9,10];function isDL(){try{return !!(window.isDeload&&window.isDeload())}catch(e){return false}}
function ballKg(n){return n==='Rotations-Slam'?S.ball.kg2:S.ball.kg}
function fixProg(){if(!(S.pallof>0))S.pallof=10;if(!(S.carry>0))S.carry=16;if(!S.ball)S.ball={on:false,kg:5,type:'slam'};if(S.ball.type!=='wall'&&S.ball.type!=='slam')S.ball.type='slam';if(BALLKG.indexOf(S.ball.kg)<0)S.ball.kg=5;if(BALLKG.indexOf(S.ball.kg2)<0)S.ball.kg2=5;var w=S.week||1;if(!S.cs)S.cs=Math.min(7,Math.max(1,w));if(S.zs===undefined)S.zs=0;if(!S.ps)S.ps=Math.min(5,Math.max(1,w));S.cf=S.cf||0;S.pok=S.pok||0;if(S.prot===undefined)S.prot=true;if(!(S.pri>=0&&S.pri<3))S.pri=0;if(!(S.prw>=1&&S.prw<=4))S.prw=1;if(!(S.prl>=1&&S.prl<=3))S.prl=1;if(!S.ladder)S.ladder={on:false};if(!S.step)S.step={on:false,h:30};if([20,30,40].indexOf(S.step.h)<0)S.step.h=30}
function stgL(h){return h.kind==='z2'?'':(h.week?' · Stufe '+h.week:'')}

/* ---------- Zustand ---------- */
var mem=null;
function dflt(){return {hfmax:188,week:1,history:[],mode:'bike',prev:'none',next:'none',penv:'in'}}
function load(){var w=window.enduGet&&window.enduGet();return (w&&w.history)?w:dflt()}
var S=dflt();
function fixS(){S.mode=S.mode||'bike';S.prev=S.prev||'none';S.next=S.next||'none';S.penv=S.penv||'in';S.damp=S.damp||{bike:4,row:4};fixProg();S.tdays=S.tdays||[1,3,5];S.box=S.box||{on:true,h:51};if([51,61,76].indexOf(S.box.h)<0)S.box.h=51;if(S.auto===undefined)S.auto=true;if(!Array.isArray(S.history))S.history=[]}
function save(){try{window.enduSet&&window.enduSet(S)}catch(e){}}
var tab='cardio';

function fmt(sec){sec=Math.max(0,Math.round(sec));var m=Math.floor(sec/60),s=sec%60;return m+':'+(s<10?'0':'')+s}
function zr(lo,hi){var a=Math.min(5,Math.max(1,Math.floor((lo-50)/10)+1)),b=Math.min(5,Math.max(1,Math.ceil((hi-50)/10)));if(b<a)b=a;return a===b?'Zone '+a:'Zone '+a+'–'+b}
function bpmAt(p){return Math.round(S.hfmax*p/100)}
function isDone(id){var lim=Date.now()-6*864e5;return S.history.some(function(h){return h.sid===id&&new Date(h.ts).getTime()>lim})}
function wk(){fixProg();return {w:S.cs,name:CSN[S.cs-1],cardio:isDL()?[zsess(S.zs),zsess(S.zs)]:[CST[S.cs-1],zsess(S.zs)],plyo:(S.prot?rotPlan():PST[S.ps-1])}}

/* ---------- Puls (Bluetooth) ---------- */
var lastHR=0,curBpm=null,hrDevice=null,hrOn=false;
function zoneOf(b){var p=b/S.hfmax*100;if(p<50)return{c:'',n:'Ruhe'};if(p<60)return{c:'z1',n:'Z1 Warm-up'};if(p<70)return{c:'z2',n:'Z2 Leicht'};if(p<80)return{c:'z3',n:'Z3 Aerob'};if(p<90)return{c:'z4',n:'Z4 Intensiv'};return{c:'z5',n:'Z5 Maximal'}}
function showMsg(t,ok){var m=$('#hrmsg');if(!t){m.hidden=true;return}var n=m.querySelector('.t');if(!n){n=document.createElement('span');n.className='t';m.appendChild(n)}n.textContent=t;m.className='msg'+(ok?' ok':'');m.hidden=false}
function paintHR(){
 var bpm=$('#bpm'),pct=$('#pct'),z=$('#zone'),btn=$('#btn-hr');
 if(curBpm==null){bpm.textContent='–';pct.textContent=hrOn?'Signal verloren':'kein Signal';z.className='chip';z.textContent=hrOn?'Warte auf Puls':'Kein Gurt'}
 else{var zz=zoneOf(curBpm);bpm.textContent=curBpm;pct.textContent=Math.round(curBpm/S.hfmax*100)+' % HFmax';z.className='chip '+zz.c;z.textContent=zz.n}
 btn.textContent=hrOn?'Verbunden':'Gurt verbinden';
}
function onHR(e){
 var v=e.target.value,f=v.getUint8(0),b=(f&1)?v.getUint16(1,true):v.getUint8(1);
 if(!b)return;curBpm=b;lastHR=Date.now();hrOn=true;paintHR();sample(b);updateRun();
}
async function subscribe(dev){
 var srv=await dev.gatt.connect();
 var svc=await srv.getPrimaryService('heart_rate');
 var ch=await svc.getCharacteristic('heart_rate_measurement');
 await ch.startNotifications();
 ch.addEventListener('characteristicvaluechanged',onHR);
}
document.addEventListener('visibilitychange',function(){
 if(document.visibilityState!=='visible')return;
 if(R&&!R.finished){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wake=l}).catch(function(){})}catch(e){}}
 if(hrDevice&&R&&!R.finished){var st=hrDevice.gatt&&hrDevice.gatt.connected;if(!st||Date.now()-lastHR>8000){subscribe(hrDevice).then(function(){hrOn=true;showMsg('Gurt wieder verbunden.',true);setTimeout(function(){showMsg('')},2500)}).catch(function(){showMsg('Puls im Hintergrund verloren. Tippe oben auf „Gurt verbinden“.')})}}
});
var retried=false;
function onDisc(){
 hrOn=false;curBpm=null;paintHR();
 if(!retried&&hrDevice){retried=true;showMsg('Verbindung unterbrochen, versuche neu zu verbinden …');
  setTimeout(function(){subscribe(hrDevice).then(function(){hrOn=true;retried=false;showMsg('Gurt wieder verbunden.',true);setTimeout(function(){showMsg('')},2500)}).catch(function(){showMsg('Gurt getrennt. Tippe oben auf „Gurt verbinden“.')})},2000)}
 else showMsg('Gurt getrennt. Tippe oben auf „Gurt verbinden“.');
}
async function connectHR(){
 if(!navigator.bluetooth){showMsg('Dieser Browser kann keine Bluetooth-Geräte ansprechen. Nutze Chrome auf Android oder am Computer und öffne die Seite direkt im Browser (iPhone-Safari unterstützt das nicht). Du kannst die Einheiten trotzdem ohne Gurt fahren und die Werte danach von Hand eintragen.');return}
 try{
  var dev=await navigator.bluetooth.requestDevice({filters:[{services:['heart_rate']}]});
  hrDevice=dev;retried=false;dev.addEventListener('gattserverdisconnected',onDisc);
  await subscribe(dev);hrOn=true;showMsg('Verbunden mit '+(dev.name||'Brustgurt')+'.',true);setTimeout(function(){showMsg('')},2500);paintHR();
 }catch(err){
  if(err&&err.name==='NotFoundError'){showMsg('Kein Gerät ausgewählt. Gurt anlegen, feucht machen und noch einmal versuchen. Die Uhr darf den Gurt gerade nicht per Bluetooth belegen.')}
  else if(err&&err.name==='SecurityError'){showMsg('Bluetooth ist in dieser Ansicht blockiert. Öffne die Seite direkt im Chrome-Browser.')}
  else{showMsg('Verbindung fehlgeschlagen: '+(err&&err.message?err.message:'unbekannter Fehler'))}
 }
}
$('#btn-hr').addEventListener('click',connectHR);
setInterval(function(){if(curBpm!=null&&Date.now()-lastHR>6000){curBpm=null;paintHR();updateRun()}},1000);

/* ---------- Töne ---------- */
var AC=null;
function beep(n,f){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();for(var i=0;i<n;i++){var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f||880;g.gain.value=.15;o.connect(g);g.connect(AC.destination);var t=AC.currentTime+i*.2;o.start(t);o.stop(t+.12)}}catch(e){}try{if(navigator.vibrate&&localStorage.getItem('p531_vib')!=='0')navigator.vibrate(n===1?40:n===2?[120,80,120]:[300,150,300,150,300])}catch(e){}}

/* ---------- Cardio: Phasen ---------- */
function buildPhases0(s){
 var P=[];
 if(s.kind==='z2'){P.push({k:'easy',label:'Locker',secs:s.mins*60,lo:s.lo,hi:s.hi,hint:'Gesprächstempo, Dämpfer 3–4, Kadenz um 90.'});return P}
 P.push({k:'warm',label:'Aufwärmen',secs:600,lo:60,hi:70,hint:'Locker, Dämpfer 3–4, Kadenz 90+. In den letzten 2 Min zweimal kurz steigern.'});
 if(s.kind==='4x4'){
  for(var b=1;b<=s.blocks;b++){
   P.push({k:'work',label:'Block '+b+' von '+s.blocks,secs:s.wsec||240,lo:s.lo,hi:s.hi,blk:b,hint:(s.wsec&&s.wsec<=120?'Kräftig starten, nach Watt und Gefühl fahren, der Puls hinkt hinterher.':'Zügig starten, ab Minute 2 im Zielband bleiben.')});
   if(b<s.blocks)P.push({k:'rest',label:'Pause',secs:s.rsec||180,lo:50,hi:70,hint:'Locker weiterfahren, nicht anhalten.'});
  }
 }else if(s.kind==='3030'){
  for(var st=1;st<=s.sets;st++){
   for(var r=1;r<=s.reps;r++){
    P.push({k:'work',label:'Hart '+r+'/'+s.reps,secs:30,blk:st,hint:'Satz '+st+' von '+s.sets+'. Hohe Watt, Kadenz 100+.'});
    P.push({k:'rest',label:'Locker',secs:30,blk:st,hint:'Satz '+st+' von '+s.sets+'. Locker treten.'});
   }
   if(st<s.sets)P.push({k:'rest',label:'Satzpause',secs:240,lo:50,hi:70,hint:'Ruhig weiterfahren.'});
  }
 }
 P.push({k:'cool',label:'Ausfahren',secs:300,lo:50,hi:65,hint:'Sehr locker, bis der Puls unter etwa 100 fällt.'});
 return P;
}

function buildPhases(s,m){var P=buildPhases0(s);if(m&&m.noHr){P.forEach(function(p){delete p.lo;delete p.hi})}return P}


/* ---------- Teilen: Ergebnisbild ---------- */
var SH=null,SHCV=null;
function findSess(sid){var r=null;CST.forEach(function(c){if(c.id===sid)r=c});ZMIN.forEach(function(m,i){if(sid==='z'+m)r=zsess(i)});if(r)return r;WEEKS.forEach(function(w){w.cardio.forEach(function(c){if(c.id===sid)r=c})});return r}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function fitT(c,t,maxW,size,wt,F){var z=size;c.font=wt+' '+z+'px '+F;while(c.measureText(t).width>maxW&&z>26){z-=2;c.font=wt+' '+z+'px '+F}return z}
function mmss(sec){sec=Math.max(0,Math.round(sec));var m=Math.floor(sec/60),r=sec%60;return m+':'+(r<10?'0':'')+r}
function shareTiles(h){
 if(h.type==='plyo'){
  var rd={gut:'frisch',mittel:'mittel',muede:'müde'}[h.ready]||'–';
  return [['SÄTZE',h.sets.done+'/'+h.sets.total,''],['BEINE',rd,''],['ÜBUNGEN',h.exs?String(h.exs.length):'–','']];
 }
 var sess=findSess(h.sid),hf=h.hfmax||188;
 if(h.overall){
  var third;
  var bl=(h.blocks||[]).filter(function(b){return b.avg!=null||b.last2!=null});
  if(h.kind==='4x4'&&sess&&bl.length){
   var lo=Math.round(hf*sess.lo/100),hi=Math.round(hf*sess.hi/100)+3,n=0;
   bl.forEach(function(b){var ref=b.last2!=null?b.last2:b.avg;if(ref!=null&&ref>=lo&&ref<=hi)n++});
   third=['BLÖCKE IM ZIEL',n+'/'+bl.length,''];
  }else if(h.bandSec!=null&&h.mainSec){third=['IM BAND',Math.round(h.bandSec/h.mainSec*100)+' %','']}
  else third=['DAUER',mmss(h.durSec||0),''];
  return [['Ø PULS',String(h.overall.avg),'bpm'],['MAX PULS',String(h.overall.max),'bpm'],third];
 }
 var gm=h.mode?modeBy(h.mode).n:'–';
 return [['DAUER',mmss(h.durSec||0),''],['BLÖCKE',h.blocks&&h.blocks.length?String(h.blocks.length):'–',''],['GERÄT',gm,'']];
}
function nice(l){return String(l).split(' ').map(function(w,i){return (i>0&&(w==='IM'||w==='DER'))?w.toLowerCase():w.charAt(0)+w.slice(1).toLowerCase()}).join(' ')}
function buildShareE(h){
 var W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d');
 var F='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';
 var INK='#f3f5f8',MUT='#8f9aa8',ACC='#ff7a3d',EZ='#2fc4dc',CARD='#151a21',LINE='#252c36',OK='#4cc78a';
 var hard=h.type==='plyo'||h.kind!=='z2',LC=hard?ACC:EZ;
 c.fillStyle='#0a0d12';c.fillRect(0,0,W,H);
 var gl=c.createRadialGradient(W*0.85,-80,40,W*0.85,-80,760);gl.addColorStop(0,hard?'rgba(255,122,61,.30)':'rgba(47,196,220,.28)');gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(0,0,W,H);
 var d=new Date(h.ts),ds=('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear();
 c.textBaseline='alphabetic';c.textAlign='left';
 // Kopfzeile
 c.fillStyle=LC;rr(c,72,64,64,64,20);c.fill();
 c.strokeStyle='#0a0d12';c.lineWidth=5;c.lineCap='round';c.lineJoin='round';c.beginPath();
 if(h.type==='plyo'){c.moveTo(106,76);c.lineTo(94,100);c.lineTo(106,100);c.lineTo(100,118);c.lineTo(116,92);c.lineTo(104,92);c.closePath()}
 else{c.moveTo(84,98);c.lineTo(94,98);c.lineTo(100,82);c.lineTo(108,114);c.lineTo(114,98);c.lineTo(124,98)}
 c.stroke();
 c.fillStyle=INK;c.font='700 32px '+F;c.fillText(h.type==='plyo'?'Plyo':'Ausdauer',156,92);
 c.fillStyle=MUT;c.font='500 26px '+F;c.fillText(h.type==='plyo'?(h.rot?('Woche '+h.rot.w+'/4 · Niveau '+h.rot.l):('Stufe '+(h.week||h.stage||1))):(h.kind==='z2'?'Zone 2':(h.week?'Stufe '+h.week:'Intervalle')),156,124);
 c.textAlign='right';c.fillStyle=MUT;c.font='500 28px '+F;c.fillText(ds,W-72,104);c.textAlign='left';
 // Titel
 fitT(c,h.title,W-144,76,'700',F);c.fillStyle=INK;c.fillText(h.title,72,236);
 // Info-Chips
 var sub=[];
 if(h.type==='plyo'){sub.push(h.env==='out'?'Outdoor':'Indoor');if(h.box)sub.push('Box '+h.box+' cm')}
 else{if(h.mode)sub.push(modeBy(h.mode).n);if(h.damp)sub.push('Dämpfer '+h.damp);if(h.durSec)sub.push(mmss(h.durSec)+' Min')}
 var sx=72;c.font='600 27px '+F;
 sub.forEach(function(t){var w=c.measureText(t).width+44;c.fillStyle=CARD;rr(c,sx,268,w,56,28);c.fill();c.strokeStyle=LINE;c.lineWidth=2;c.stroke();c.fillStyle=INK;c.fillText(t,sx+22,305);sx+=w+14});
 // Kennzahlen
 var tiles=shareTiles(h),T0=tiles[0];
 var hy=372;
 c.fillStyle=CARD;rr(c,72,hy,W-144,410,36);c.fill();c.strokeStyle=LINE;c.lineWidth=2;c.stroke();
 c.fillStyle=MUT;c.font='600 28px '+F;c.fillText(nice(T0[0]),112,hy+66);
 var hs=Math.round(fitT(c,T0[1],520,170,'700',F));c.fillStyle=INK;c.fillText(T0[1],108,hy+72+hs*0.8);
 var hw=c.measureText(T0[1]).width;
 if(T0[2]){c.fillStyle=MUT;c.font='600 44px '+F;c.fillText(T0[2],108+hw+14,hy+72+hs*0.8)}
 // Zonen-Badge
 if(h.type!=='plyo'&&h.overall){
  var hf0=h.hfmax||188,pc=Math.round(h.overall.avg/hf0*100),zn=pc<60?'Zone 1':pc<70?'Zone 2':pc<80?'Zone 3':pc<90?'Zone 4':'Zone 5';
  var zt=zn+' · '+pc+' % HFmax';c.font='700 28px '+F;var zw=c.measureText(zt).width+44;
  c.fillStyle=hard?'rgba(255,122,61,.16)':'rgba(47,196,220,.16)';rr(c,W-72-40-zw,hy+40,zw,56,28);c.fill();
  c.fillStyle=LC;c.fillText(zt,W-72-40-zw+22,hy+77);
 }
 // Sekundärwerte
 var sy=hy+276;c.strokeStyle=LINE;c.lineWidth=2;c.beginPath();c.moveTo(112,sy-26);c.lineTo(W-112,sy-26);c.stroke();
 var cw3=(W-224)/2;
 [tiles[1],tiles[2]].forEach(function(t,i){
  var x=112+i*cw3;
  c.fillStyle=MUT;c.font='600 26px '+F;c.fillText(nice(t[0]),x,sy+22);
  fitT(c,t[1],cw3-60-(t[2]?80:0),70,'700',F);c.fillStyle=INK;c.fillText(t[1],x,sy+100);
  if(t[2]){var vw=c.measureText(t[1]).width;c.fillStyle=MUT;c.font='600 30px '+F;c.fillText(t[2],x+vw+10,sy+100)}
 });
 if(true){c.strokeStyle=LINE;c.beginPath();c.moveTo(112+cw3-24,sy);c.lineTo(112+cw3-24,sy+110);c.stroke()}
 // Hauptfläche
 var cx=112,cy=hy+400,cw=W-224,ch=130;
 c.fillStyle=MUT;c.font='500 24px '+F;
 // Verlauf-Karte (nur Ausdauer) oder Übungsliste (Plyo)
 var gy=hy+410+28,gh=H-gy-190;
 if(h.type==='plyo'){
  var ex2=h.exs&&h.exs.length?h.exs:null;
  c.fillStyle=CARD;rr(c,72,gy,W-144,gh,32);c.fill();c.strokeStyle=LINE;c.lineWidth=2;c.stroke();
  c.fillStyle=MUT;c.font='600 26px '+F;c.fillText('Übungen',112,gy+58);
  if(ex2){
   var n=Math.min(ex2.length,7),rh2=Math.min(60,(gh-96)/n);
   ex2.slice(0,n).forEach(function(e,i){
    var y=gy+100+i*rh2+rh2/2;
    c.fillStyle=INK;c.font='600 30px '+F;fitT(c,e.n,cw-(e.sets*38)-20,30,'600',F);c.textAlign='left';c.fillText(e.n,112,y+10);
    for(var k=0;k<e.sets;k++){var dx=W-112-(e.sets-k)*38+14;c.beginPath();c.arc(dx,y,13,0,Math.PI*2);if(k<e.done){c.fillStyle=ACC;c.fill()}else{c.strokeStyle=LINE;c.lineWidth=4;c.stroke()}}
    if(i<n-1){c.strokeStyle=LINE;c.lineWidth=1.5;c.beginPath();c.moveTo(112,y+rh2/2);c.lineTo(W-112,y+rh2/2);c.stroke()}
   });
  }else{c.fillStyle=MUT;c.font='600 30px '+F;c.fillText(h.sets.done+' von '+h.sets.total+' Sätzen erledigt',112,gy+110)}
 }else{
  c.fillStyle=CARD;rr(c,72,gy,W-144,gh,32);c.fill();c.strokeStyle=LINE;c.lineWidth=2;c.stroke();
  c.fillStyle=MUT;c.font='600 26px '+F;c.fillText('Pulsverlauf',112,gy+58);
  var hf=h.hfmax||188,sess=findSess(h.sid),curve=h.curve&&h.curve.length>1?h.curve:null;
  var px=112+70,pw=W-224-70,py=gy+88,ph=gh-88-60;
  var mx=h.overall?h.overall.max:hf;if(curve)curve.forEach(function(p){if(p[1]>mx)mx=p[1]});
  var ymin=hf*0.5,ymax=Math.max(hf,mx+3);
  function Y(b){return py+ph-(b-ymin)/(ymax-ymin)*ph}
  if(sess&&sess.lo!=null){c.fillStyle=hard?'rgba(76,199,138,.13)':'rgba(47,196,220,.12)';c.fillRect(px,Y(hf*sess.hi/100),pw,Y(hf*sess.lo/100)-Y(hf*sess.hi/100))}
  [60,70,80,90,100].forEach(function(pc){
   var yy=Y(hf*pc/100);if(yy<py-2||yy>py+ph+2)return;
   c.strokeStyle=LINE;c.lineWidth=1.5;c.beginPath();c.moveTo(px,yy);c.lineTo(px+pw,yy);c.stroke();
   c.fillStyle=MUT;c.font='600 22px '+F;c.textAlign='right';c.fillText(pc+' %',px-14,yy+8);c.textAlign='left';
  });
  if(curve){
   var TT=curve[curve.length-1][0]||1;
   function X(t){return px+t/TT*pw}
   var pts=curve.map(function(p){return [X(p[0]),Y(p[1])]});
   var gr=c.createLinearGradient(0,py,0,py+ph);gr.addColorStop(0,hard?'rgba(255,122,61,.38)':'rgba(47,196,220,.36)');gr.addColorStop(1,'rgba(0,0,0,0)');
   c.beginPath();c.moveTo(pts[0][0],py+ph);pts.forEach(function(q){c.lineTo(q[0],q[1])});c.lineTo(pts[pts.length-1][0],py+ph);c.closePath();c.fillStyle=gr;c.fill();
   c.beginPath();pts.forEach(function(q,i){if(i)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});
   c.strokeStyle=LC;c.lineWidth=6;c.lineJoin='round';c.lineCap='round';c.stroke();
   c.fillStyle=MUT;c.font='600 22px '+F;c.textAlign='left';c.fillText('0:00',px,gy+gh-24);c.textAlign='right';c.fillText(mmss(TT),px+pw,gy+gh-24);c.textAlign='left';
  }else if(h.blocks&&h.blocks.some(function(b){return b.avg!=null})){
   var bl=h.blocks.filter(function(b){return b.avg!=null}),bw=Math.min(90,pw/bl.length*0.6),gap=pw/bl.length;
   bl.forEach(function(b,i){
    var x=px+gap*i+(gap-bw)/2,y=Y(b.avg);c.fillStyle=LC;rr(c,x,y,bw,py+ph-y,12);c.fill();
    c.fillStyle=INK;c.font='700 24px '+F;c.textAlign='center';c.fillText(String(b.avg),x+bw/2,y-10);c.fillStyle=MUT;c.fillText(String(b.blk),x+bw/2,gy+gh-24);c.textAlign='left';
   });
  }else{
   c.fillStyle=MUT;c.font='600 28px '+F;c.textAlign='center';c.fillText(h.src==='garmin'?'Werte von der Garmin-Uhr':'Keine Pulsdaten aufgezeichnet',px+pw/2,py+ph/2);c.textAlign='left';
  }
 }
 // Blockzeile
 if(h.type!=='plyo'&&h.blocks&&h.blocks.length){
  var x0=72,yy=H-170;c.font='600 26px '+F;
  h.blocks.slice(0,8).forEach(function(b){
   var t=(h.kind==='3030'?'S':'B')+b.blk+(b.avg!=null?'  Ø '+b.avg:'')+(b.watt!=null?'  '+b.watt+' W':'');
   var w=c.measureText(t).width+36;
   if(x0+w>W-72){return}
   c.fillStyle=CARD;rr(c,x0,yy,w,52,26);c.fill();c.strokeStyle=LINE;c.lineWidth=2;c.stroke();c.fillStyle=INK;c.fillText(t,x0+18,yy+35);x0+=w+12;
  });
 }
 c.fillStyle=MUT;c.font='600 24px '+F;c.textAlign='center';c.fillText('Wendler 5/3/1 + Ausdauer',W/2,H-60);c.textAlign='left';
 return cv;
}
var SHCB=null;
function closeShare(){var o=document.getElementById('shr');if(o)o.parentNode.removeChild(o);SH=null;SHCV=null;if(SHCB){var f=SHCB;SHCB=null;try{f()}catch(e){}}}
function shareFileE(cb){if(!SHCV)return;SHCV.toBlob(function(b){if(b)cb(new File([b],'ausdauer-'+SH.id+'.png',{type:'image/png'}),b)},'image/png')}
function openShare(h){
 if(!h)return;SH=h;
 var o=document.getElementById('shr');if(!o){o=document.createElement('div');o.id='shr';(document.getElementById('endu')||document.body).appendChild(o)}
 o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:80;background:var(--bg);overflow:auto;padding:16px';
 o.innerHTML='<div style="max-width:520px;margin:0 auto;display:flex;flex-direction:column;gap:10px"><h2 style="font-family:var(--fd);font-size:30px">Geschafft</h2>'+(h.prog?'<p class="sm" style="font-weight:600">'+h.prog+'</p>':'')+'<img id="shimg" alt="Ergebnisbild" style="width:100%;border-radius:14px;display:block"><button class="btn primary" id="shgo" type="button">Teilen</button><button class="btn ghost" id="shcl" type="button">Schließen</button><p class="sm">Tipp: Das Bild gedrückt halten und speichern.</p></div>';
 try{SHCV=buildShareE(h);$('#shimg').src=SHCV.toDataURL('image/png')}catch(e){}
 $('#shcl').addEventListener('click',closeShare);
 $('#shgo').addEventListener('click',function(){shareFileE(function(f,b){try{if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:SH.title}).catch(function(){});return}}catch(e){}$('#shgo').textContent='Teilen nicht möglich – Bild gedrückt halten'})});
}
function saveShareE(f,b){try{var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(u)},4000)}catch(e){}}

/* ---------- Läufer ---------- */
var R=null,wake=null;
function startRun(s){
 R={s:s,mode:modeBy(S.mode),phases:buildPhases(s,modeBy(S.mode)),i:0,end:0,left:0,paused:false,all:[],t0:Date.now(),lastTick:0,finished:false,timer:null};
 beep(1);
 try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wake=l}).catch(function(){})}catch(e){}
 $('#run').hidden=false;document.body.style.overflow='hidden';
 begin(0);R.timer=setInterval(tick,200);
}
function begin(i){
 R.i=i;var p=R.phases[i];R.end=performance.now()+p.secs*1000;R.lastTick=0;
 if(i>0)beep(2,p.k==='work'?990:660);
 renderRun();
}
function tick(){
 if(!R||R.paused||R.finished)return;
 var left=Math.ceil((R.end-performance.now())/1000);
 if(left<=0){next();return}
 if(left<=5&&left!==R.lastTick){R.lastTick=left;beep(1,700)}
 fillGap();
 updateRun();
}
function fillGap(){
 var n=performance.now();
 if(R.lastFill&&n-R.lastFill<1000)return;
 var real=R.all.filter(function(x){return !x.fill});
 if(!real.length)return;
 var lastT=real[real.length-1].t;
 if(n-lastT<6000)return;
 var p=R.phases[R.i];
 var pool=real.filter(function(x){return x.k===p.k&&x.blk===(p.blk==null?null:p.blk)});
 if(!pool.length)pool=real;
 var b=Math.round(avg(pool.map(function(x){return x.bpm})));
 var inb=(p.lo!=null&&p.hi!=null&&(p.k==='work'||p.k==='easy'))?(b>=bpmAt(p.lo)&&b<=bpmAt(p.hi)):null;
 R.lastFill=n;R.fillSec=(R.fillSec||0)+1;
 R.all.push({t:n,bpm:b,k:p.k,blk:p.blk==null?null:p.blk,rem:(R.end-n)/1000,inb:inb,fill:true});
}
function next(){if(R.i+1>=R.phases.length){finishRun(false)}else begin(R.i+1)}
function sample(b){
 if(!R||R.paused||R.finished)return;
 var p=R.phases[R.i],rem=(R.end-performance.now())/1000;
 var inb=(p.lo!=null&&p.hi!=null&&(p.k==='work'||p.k==='easy'))?(b>=bpmAt(p.lo)&&b<=bpmAt(p.hi)):null;
 R.all.push({t:performance.now(),bpm:b,k:p.k,blk:p.blk==null?null:p.blk,rem:rem,inb:inb});
}
function renderRun(){
 var p=R.phases[R.i],nx=R.phases[R.i+1];
 var cls=(p.k==='work')?'phase work':'phase';
 var band=(p.lo!=null)?'<div class="gauge" aria-hidden="true"><div class="band" style="left:'+((p.lo-50)/50*100)+'%;width:'+((p.hi-p.lo)/50*100)+'%"></div><div class="mk" id="mk" style="left:0%"></div></div><div class="gscale"><span>50 %</span><span>75 %</span><span>100 % HFmax</span></div>':'';
 var tgt=(p.lo!=null)?zr(p.lo,p.hi)+' · '+p.lo+'–'+p.hi+' % HFmax · '+bpmAt(p.lo)+'–'+bpmAt(p.hi)+' bpm':(R.mode&&R.mode.noHr?'Ziel nach Gefühl, Puls im Wasser unzuverlässig':'Ziel: Watt und Tempo, Puls folgt');
 $('#run').innerHTML='<div class="wrap">'+
 '<div class="'+cls+'"><div class="lab">'+p.label+'</div><div class="cd" id="cd">'+fmt(p.secs)+'</div><div class="sub">'+tgt+'</div></div>'+
 '<div class="bigbpm" id="rb">–</div>'+band+'<div class="status" id="st"></div>'+
 '<p class="sm" style="text-align:center">'+p.hint+((p.k==='work'||p.k==='easy')&&R.mode?' '+tipFor(R.mode,R.s):'')+'</p>'+
 '<p class="sm" style="text-align:center">Tipp: App im Vordergrund lassen. Im Hintergrund bricht der Pulsempfang oft ab.</p>'+'<p class="sm" style="text-align:center">'+(nx?'Danach: '+nx.label+' ('+fmt(nx.secs)+')':'Danach: Ende')+'</p>'+
 '<div class="ctl"><button class="btn" id="bp" type="button">'+(R.paused?'Weiter':'Pause')+'</button><button class="btn" id="bs" type="button">Überspringen</button><button class="btn danger" id="be" type="button">Beenden</button></div></div>';
 $('#bp').addEventListener('click',function(){if(R.paused){R.paused=false;R.end=performance.now()+R.left}else{R.paused=true;R.left=R.end-performance.now()}$('#bp').textContent=R.paused?'Weiter':'Pause'});
 $('#bs').addEventListener('click',next);
 $('#be').addEventListener('click',function(){finishRun(true)});
 updateRun();
}
function updateRun(){
 if(!R||R.finished||!$('#cd'))return;
 var p=R.phases[R.i],rem=R.paused?R.left/1000:(R.end-performance.now())/1000;
 $('#cd').textContent=fmt(Math.ceil(rem));
 $('#rb').textContent=curBpm==null?'–':curBpm;
 var mk=$('#mk'),st=$('#st');
 if(mk&&curBpm!=null){mk.style.left=Math.max(0,Math.min(100,(curBpm/S.hfmax*100-50)/50*100))+'%'}
 st.className='status';st.textContent='';
 if(curBpm!=null&&p.lo!=null&&(p.k==='work'||p.k==='easy')){
  var lo=bpmAt(p.lo),hi=bpmAt(p.hi);
  if(curBpm<lo){if(p.k==='work'&&rem>p.secs-90){st.textContent='Puls steigt noch'}else{st.className='status low';st.textContent='Unter dem Ziel: mehr Watt'}}
  else if(curBpm>hi){st.className='status high';st.textContent='Über dem Ziel: etwas locker'}
  else{st.className='status ok';st.textContent='Im Ziel'}
 }
}
function avg(a){var s=0;for(var i=0;i<a.length;i++)s+=a[i];return a.length?s/a.length:null}
function inBandSecs(a){var s=0;for(var i=0;i<a.length;i++){if(a[i].inb){var dt=i<a.length-1?Math.min(a[i+1].t-a[i].t,3000):1000;s+=dt/1000}}return Math.round(s)}
function blockStats(blk,kind){
 var a=R.all.filter(function(x){return x.blk===blk});
 if(!a.length)return {blk:blk,avg:null,max:null,last2:null,inBand:null};
 var b=a.map(function(x){return x.bpm});
 var w=a.filter(function(x){return x.k==='work'});
 var l2=w.filter(function(x){return x.rem<=120}).map(function(x){return x.bpm});
 return {blk:blk,avg:Math.round(avg((kind==='4x4'?w.map(function(x){return x.bpm}):b))||avg(b)),max:Math.max.apply(null,b),last2:(kind==='4x4'&&l2.length)?Math.round(avg(l2)):null,inBand:kind==='4x4'?inBandSecs(w):null};
}
function finishRun(early){
 if(!R||R.finished)return;
 R.finished=true;clearInterval(R.timer);try{if(wake)wake.release()}catch(e){}
 beep(3,990);
 var s=R.s,blks=[];
 if(s.kind==='4x4'){for(var i=1;i<=s.blocks;i++)blks.push(blockStats(i,'4x4'))}
 else if(s.kind==='3030'){for(var j=1;j<=s.sets;j++)blks.push(blockStats(j,'3030'))}
 var all=R.all.map(function(x){return x.bpm});
 var main=R.all.filter(function(x){return x.k==='easy'});
 R.result={blocks:blks,overall:all.length?{avg:Math.round(avg(all)),max:Math.max.apply(null,all)}:null,bandSec:main.length?inBandSecs(main):null,mainSec:main.length?Math.round((main[main.length-1].t-main[0].t)/1000):null,early:early};
 renderResult();
}
function hintFor(s,b){
 if(s.kind!=='4x4')return '';
 if(b.avg==null)return 'Keine Pulsdaten';
 var lo=bpmAt(s.lo),hi=bpmAt(s.hi);
 var ref=b.last2!=null?b.last2:b.avg;
 if(ref>=lo&&ref<=hi+3)return 'Im Ziel';
 if(ref<lo)return 'Unter Ziel';
 return 'Über Ziel';
}
function renderResult(){
 var s=R.s,res=R.result,rows='';
 var head=(s.kind==='4x4')?'<tr><th>Block</th><th>Ø</th><th>Max</th><th>Letzte 2 Min</th><th>Im Ziel</th><th>Watt</th></tr>':'<tr><th>Satz</th><th>Ø</th><th>Max</th><th>Watt</th></tr>';
 res.blocks.forEach(function(b,i){
  var a='<td><input id="ra'+i+'" type="number" inputmode="numeric" value="'+(b.avg==null?'':b.avg)+'" aria-label="Ø Puls Block '+(i+1)+'"></td><td><input id="rm'+i+'" type="number" inputmode="numeric" value="'+(b.max==null?'':b.max)+'" aria-label="Max Puls Block '+(i+1)+'"></td>';
  var w='<td><input id="rw'+i+'" type="number" inputmode="numeric" placeholder="W" aria-label="Watt Block '+(i+1)+'"></td>';
  if(s.kind==='4x4')rows+='<tr><td>'+(i+1)+'</td>'+a+'<td>'+(b.last2==null?'–':b.last2)+'</td><td>'+(b.inBand==null?'–':fmt(b.inBand))+'<div class="sm">'+hintFor(s,b)+'</div></td>'+w+'</tr>';
  else rows+='<tr><td>'+(i+1)+'</td>'+a+w+'</tr>';
 });
 var sum='';
 if(res.overall){sum=(R.fillSec>=10?'<p class="sm" style="font-weight:600">Etwa '+Math.round(R.fillSec/60*10)/10+' Min ohne Gurtsignal sind mit dem Durchschnitt der Einheit aufgefüllt.</p>':'')+'<p>Gesamt: Ø <b>'+res.overall.avg+'</b>, Max <b>'+res.overall.max+'</b> bpm'+(res.bandSec!=null&&res.mainSec?', '+Math.round(res.bandSec/res.mainSec*100)+' % der Zeit im Band':'')+'.</p>'}
 else{sum='<p class="sm">Keine Pulsdaten aufgezeichnet. Trage die Werte von der Uhr von Hand ein.</p>'}
 $('#run').innerHTML='<div class="wrap"><h2 style="font-family:var(--fd);font-size:30px">'+(res.early?'Einheit beendet':'Geschafft')+': '+s.title+'</h2>'+sum+
 (rows?'<div class="res" style="overflow-x:auto"><table>'+head+rows+'</table></div>':'')+
 '<div class="card"><h3 style="font-size:20px">Werte von der Garmin-Uhr</h3><p class="sm">Optional. Die Uhr ist meist genauer. Trage Ø, Max und Dauer ein, dann ersetzen sie die Werte vom Gurt in der App.</p><div class="field"><input id="gavg" type="number" inputmode="numeric" placeholder="Ø bpm" aria-label="Garmin Ø Puls"><input id="gmax" type="number" inputmode="numeric" placeholder="Max bpm" aria-label="Garmin Max Puls"><input id="gdur" type="number" inputmode="numeric" placeholder="Min" aria-label="Garmin Dauer in Minuten"></div></div>'+
 '<div class="ctl" style="grid-template-columns:1fr 1fr"><button class="btn primary" id="sv" type="button">Speichern</button><button class="btn ghost" id="ds" type="button">Verwerfen</button></div></div>';
 $('#sv').addEventListener('click',saveCardio);
 $('#ds').addEventListener('click',closeRun);
}
function num(id){var e=$('#'+id);if(!e||e.value==='')return null;var n=parseInt(e.value,10);return isNaN(n)?null:n}
function curveOf(){
 var a=R.all;if(!a||!a.length)return null;
 var t0=a[0].t,tot=a[a.length-1].t-t0,bm=Math.max(5000,Math.ceil(tot/300/1000)*1000),out=[],cur=null;
 a.forEach(function(x){var bi=Math.floor((x.t-t0)/bm);if(!cur||cur.bi!==bi){if(cur)out.push([Math.round(cur.bi*bm/1000),Math.round(cur.sum/cur.n),cur.w?1:0]);cur={bi:bi,sum:0,n:0,w:false}}cur.sum+=x.bpm;cur.n++;if(x.k==='work')cur.w=true});
 if(cur)out.push([Math.round(cur.bi*bm/1000),Math.round(cur.sum/cur.n),cur.w?1:0]);
 return out;
}
function progCardio(e,s,m){
 fixProg();
 if(isDL())return 'Deload-Woche: die Stufen bleiben, wie sie sind.';
 if(s.kind==='z2'){
  var ok=!e.early&&(e.bandSec==null||!e.mainSec||e.bandSec/e.mainSec>=0.7);
  if(e.src==='garmin'&&e.overall&&e.bandSec==null&&s.lo!=null){ok=!e.early&&e.overall.avg>=bpmAt(s.lo)-2&&e.overall.avg<=bpmAt(s.hi)+3}
  if(ok&&S.zs<ZMIN.length-1){S.zs++;return 'Geschafft. Nächste lockere Einheit: '+ZMIN[S.zs]+' Min.'}
  if(ok)return 'Geschafft. 60 Min sind das Ziel, halte diese Dauer.';
  return 'Dauer bleibt bei '+ZMIN[S.zs]+' Min. Ziel: Puls im Band bleiben (mindestens 70 % der Zeit).';
 }
 if(s.kind!=='4x4')return '';
 var need=(s.wsec||0)>=120&&!(m&&m.noHr),ok2=!e.early&&e.blocks.length>0;
 if(ok2&&need)e.blocks.forEach(function(b){var v=hintFor(s,b);if(v==='Unter Ziel'||v==='Über Ziel')ok2=false});
 if(ok2){S.cf=0;if(S.cs<CST.length){S.cs++;return 'Alle Blöcke geschafft. Nächste Stufe: '+S.cs+' ('+CSN[S.cs-1]+').'}return 'Alle Blöcke geschafft. Du bist auf der letzten Stufe, steigere die Watt in kleinen Schritten.'}
 S.cf++;
 if(S.cf>=2&&S.cs>1){S.cs--;S.cf=0;return 'Zweimal nicht im Ziel. Zurück auf Stufe '+S.cs+', dort wieder aufbauen.'}
 return 'Nicht alle Blöcke im Ziel. Die Stufe wird wiederholt, noch ein Fehlschlag bringt dich eine Stufe zurück.';
}
function saveCardio(){
 var s=R.s,res=R.result;
 var blks=res.blocks.map(function(b,i){return {blk:b.blk,avg:num('ra'+i),max:num('rm'+i),last2:b.last2,inBand:b.inBand,watt:num('rw'+i)}});
 var gA=num('gavg'),gM=num('gmax'),gD=num('gdur'),ov=res.overall,bs=res.bandSec,ms=res.mainSec,cv=curveOf(),dur=Math.round((Date.now()-R.t0)/1000),src=null;
 if(gA!=null||gM!=null){ov={avg:gA!=null?gA:(ov?ov.avg:gM),max:gM!=null?gM:(ov?Math.max(ov.max,gA||0):gA)};bs=null;ms=null;cv=null;src='garmin'}
 if(gD!=null&&gD>0){dur=gD*60;src=src||'garmin'}
 S.history.unshift({id:Date.now(),ts:new Date().toISOString(),type:'cardio',sid:s.id,week:(s.kind==='z2'?null:S.cs),title:s.title,kind:s.kind,mode:(R.mode?R.mode.id:null),hfmax:S.hfmax,durSec:dur,blocks:blks,overall:ov,bandSec:bs,mainSec:ms,early:res.early,damp:(dampOn(R.mode)?S.damp[R.mode.id]:null),curve:cv,src:src});
 S.history[0].prog=progCardio(S.history[0],s,R.mode);
 save();closeRun();tab='log';renderAll();openShare(S.history[0]);
}
function closeRun(){if(R){clearInterval(R.timer);try{if(wake)wake.release()}catch(e){}}R=null;$('#run').hidden=true;$('#run').innerHTML='';document.body.style.overflow='';renderAll()}

/* ---------- Plyo ---------- */
var PS={week:0,done:{},ready:''};
function pkey(){return S.prot?('r'+S.pri+'-'+S.prw+'-'+S.prl):S.ps}
function plyoState(){fixProg();if(PS.week!==pkey()||PS.env!==S.penv){PS={week:pkey(),env:S.penv,done:{},ready:''}}return PS}
var restTimer=null,restEnd=0;
function startRest(secs){
 stopRest();restEnd=performance.now()+secs*1000;$('#restbar').hidden=false;
 function t(){var l=Math.ceil((restEnd-performance.now())/1000);$('#resttime').textContent=fmt(l);if(l<=0){stopRest();beep(2,880)}}
 t();restTimer=setInterval(t,250);
}
function stopRest(){if(restTimer){clearInterval(restTimer);restTimer=null}$('#restbar').hidden=true}
$('#restskip').addEventListener('click',stopRest);

/* ---------- Rendering ---------- */
function renderWeeks(){
 fixProg();
 var pl=(tab==='plyo'),rt=pl&&S.prot,n=rt?3:(pl?PST.length:CST.length),cur=rt?S.pri+1:(pl?S.ps:S.cs),h='';
 for(var i=1;i<=n;i++)h+='<button class="chipbtn" type="button" data-w="'+i+'" aria-pressed="'+(cur===i)+'">'+(rt?('Typ '+RTYPES[i-1].t):('Stufe '+i))+'</button>';
 $('#weeks').innerHTML=h;
 $$('#weeks .chipbtn').forEach(function(b){b.addEventListener('click',function(){var v=parseInt(b.dataset.w,10);if(pl&&S.prot){S.pri=v-1}else if(pl){S.ps=v;S.pok=0}else{S.cs=v;S.cf=0}save();stopRest();renderAll()})});
}
function selHtml(id,label,val){return '<label class="sel"><span class="sm">'+label+'</span><select id="'+id+'">'+DAYS.map(function(d){return '<option value="'+d[0]+'"'+(d[0]===val?' selected':'')+'>'+d[1]+'</option>'}).join('')+'</select></label>'}
function daysHtml(){
 var cd=curDays();
 if(cd.auto)return '<p class="sm"><b>Aus dem Kraft-Plan:</b> gestern '+lname(cd.prev)+', heute '+lname(cd.today)+', morgen '+lname(cd.next)+'.'+' <button class="chipbtn" type="button" id="manual">Selbst wählen</button></p>';
 return '<div class="pair">'+selHtml('prev','Gestern Kraft',S.prev)+selHtml('next','Morgen Kraft',S.next)+'</div>'+'<p class="sm"><button class="chipbtn" type="button" id="autoon">Aus Kraft-Plan übernehmen</button></p>';
}
function dampOn(m){return m&&(m.id==='bike'||m.id==='row')}
function dampHtml(m){
 if(!dampOn(m))return '';
 var v=S.damp[m.id]||4,h='<div class="sm">Dämpfer '+m.n+' (1–10)</div><div class="chiprow">';
 for(var i=1;i<=10;i++)h+='<button class="chipbtn" type="button" data-dp="'+i+'" aria-pressed="'+(i===v)+'">'+i+'</button>';
 return h+'</div>';
}
function renderCardio(){
 var w=wk(),m=modeBy(S.mode);
 function chips(env){return MODES.filter(function(x){return x.env===env}).map(function(x){var r=rate(x,true);return '<button class="chipbtn" type="button" data-m="'+x.id+'" aria-pressed="'+(x.id===S.mode)+'">'+x.n+' <span class="rt rt'+r+'">'+RT[r]+'</span></button>'}).join('')}
 var html=(isDL()?'<p class="sm"><b>Deload-Woche:</b> Heute nur locker. Intervalle pausieren, zwei Einheiten Zone 2 reichen. Die Stufe bleibt, wie sie ist.</p>':'')+'<p class="lead">Pro Woche: 1 harte Cardio-Einheit, 1 Plyo-Einheit, dazu 1–2 lockere Einheiten. Wähle zuerst, was heute möglich ist. Zonen beziehen sich auf deine HFmax von '+S.hfmax+' bpm.</p><p class="sm"><b>Intervalle: Stufe '+S.cs+' von '+CST.length+' ('+CSN[S.cs-1]+').</b> Sind alle Blöcke im Ziel, geht es zur nächsten Stufe. Lockere Einheit: '+ZMIN[S.zs]+' Min.</p>'+
 '<article class="card"><h3>Was ist heute möglich?</h3><div class="sm">Indoor</div><div class="chiprow">'+chips('in')+'</div><div class="sm">Outdoor</div><div class="chiprow">'+chips('out')+'</div>'+dampHtml(m)+daysHtml()+'<p class="sm">Die Markierung zeigt, wie gut Gerät und Krafttage zusammenpassen, bezogen auf harte Einheiten (Beine, Rücken, Schultern).</p></article>';
 w.cardio.forEach(function(s){
  var kv='',tot=0;
  if(s.kind==='4x4'){tot=600+s.blocks*(s.wsec||240)+(s.blocks-1)*(s.rsec||180)+300;kv='<span>Block <b>'+mm(s.wsec||240)+'</b></span><span>Pause <b>'+mm(s.rsec||180)+'</b></span>'+(m.noHr?'':'<span>Ziel <b>'+zr(s.lo,s.hi)+' · '+s.lo+'–'+s.hi+' % HFmax</b> ('+bpmAt(s.lo)+'–'+bpmAt(s.hi)+' bpm)</span>')+'<span>Gesamt <b>ca. '+Math.round(tot/60)+' Min</b></span>'}
  else if(s.kind==='z2')kv='<span>Dauer <b>'+s.mins+' Min</b></span>'+(m.noHr?'':'<span>Ziel <b>'+zr(s.lo,s.hi)+' · '+s.lo+'–'+s.hi+' % HFmax</b> ('+bpmAt(s.lo)+'–'+bpmAt(s.hi)+' bpm)</span>');
  else kv='<span>Sätze <b>'+s.sets+' × '+s.reps+' × 30/30</b></span><span>Satzpause <b>4 Min</b></span>';
  var r=rate(m,!!s.hard);
  html+='<article class="card"><div class="row"><span class="tag '+(s.hard?'hard':'easy')+'">'+(s.hard?'Hart':'Locker')+'</span>'+(isDone(s.id)?'<span class="done">✓ erledigt</span>':'')+'</div><h3>'+s.title+'</h3><div class="kv">'+kv+'</div><p class="sm">'+s.info+'</p><p class="sm"><b>'+m.n+' ('+RT[r]+'):</b> '+tipFor(m,s)+'</p><button class="btn primary" type="button" data-start="'+s.id+'">Starten mit '+m.n+'</button></article>';
 });
 $('#tab-cardio').innerHTML=html;
 $$('#tab-cardio [data-start]').forEach(function(b){b.addEventListener('click',function(){var s=w.cardio.filter(function(x){return x.id===b.dataset.start})[0];startRun(s)})});
 $$('#tab-cardio [data-dp]').forEach(function(b){b.addEventListener('click',function(){S.damp[m.id]=parseInt(b.dataset.dp,10);save();renderCardio()})});
 $$('#tab-cardio [data-m]').forEach(function(b){b.addEventListener('click',function(){S.mode=b.dataset.m;save();renderCardio()})});
 if($('#prev')){$('#prev').addEventListener('change',function(){S.prev=this.value;save();renderCardio()});$('#next').addEventListener('change',function(){S.next=this.value;save();renderCardio()})}
 if($('#manual'))$('#manual').addEventListener('click',function(){S.auto=false;save();renderCardio()});
 if($('#autoon'))$('#autoon').addEventListener('click',function(){S.auto=true;save();renderCardio()});
}

/* ---------- Sprint-Timer (automatisch, ohne Bestätigung) ---------- */
var SP=null;
function sprintSpec(list,out,dm){
 var k=-1;list.forEach(function(e,i){if(k<0&&(e.spr||e.dev))k=i});
 if(k<0)return null;
 var e=list[k],m=/(\d+)\s*s/.exec(String(e.reps)),work=m?parseInt(m[1],10):(/30/.test(e.n)?8:6);
 return {idx:k,sets:e.sets,work:work,rest:e.rest,warm:out?120:90,cool:120,
  wlab:out?'Einlaufen':'Einfahren',
  whint:out?'Locker traben und zwei Steigerungen, du bist ja schon warm.':'Locker treten und zum Schluss zwei kurze Steigerungen, du bist ja schon warm.',
  slab:'Sprint',shint:e.dev?dm.tip.spr:e.cue,
  rlab:'Pause',rhint:out?'Zurückgehen und locker atmen.':'Ganz locker weiterrollen und durchatmen.'};
}
function sprintStart(spec,done){
 if(SP)sprintClose(true);
 var ph=[{k:'warm',secs:spec.warm,label:spec.wlab,hint:spec.whint}];
 for(var i=1;i<=spec.sets;i++){
  ph.push({k:'work',secs:spec.work,label:spec.slab+' '+i+' von '+spec.sets,hint:spec.shint,n:i});
  if(i<spec.sets)ph.push({k:'rest',secs:spec.rest,label:spec.rlab,hint:spec.rhint});
 }
 ph.push({k:'cool',secs:spec.cool,label:'Ausfahren',hint:'Locker austreten, Puls runterbringen.'});
 SP={ph:ph,i:0,end:0,left:0,paused:false,last:0,done:done,spec:spec,sprints:0};
 var o=document.getElementById('sprt');if(!o){o=document.createElement('div');o.id='sprt';document.body.appendChild(o)}
 o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:95;background:var(--bg);overflow:auto;padding:16px';
 try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){if(SP)SP.wake=l;else l.release()}).catch(function(){})}catch(e){}
 document.body.style.overflow='hidden';
 beep(1);sprintBegin(0);SP.timer=setInterval(sprintTick,200);
}
function sprintBegin(i){
 SP.i=i;var p=SP.ph[i];SP.end=performance.now()+p.secs*1000;SP.last=0;
 if(i>0)beep(p.k==='work'?3:2,p.k==='work'?990:660);
 sprintRender();
}
function sprintTick(){
 if(!SP||SP.paused)return;
 var left=Math.ceil((SP.end-performance.now())/1000);
 if(left<=0){sprintNext();return}
 if(left<=5&&left!==SP.last&&SP.ph[SP.i].secs>6){SP.last=left;beep(1,700)}
 sprintUpd();
}
function sprintNext(){
 var p=SP.ph[SP.i];if(p.k==='work')SP.sprints=p.n;
 if(SP.i+1>=SP.ph.length){sprintClose(false)}else sprintBegin(SP.i+1);
}
function sprintRender(){
 var p=SP.ph[SP.i],nx=SP.ph[SP.i+1],col=p.k==='work'?'#d9372b':(p.k==='rest'?'#1f8a4c':'var(--ink)');
 document.getElementById('sprt').innerHTML='<div style="max-width:520px;margin:0 auto;display:flex;flex-direction:column;gap:14px;text-align:center">'+
 '<div class="sm" style="margin-top:8px">'+(p.k==='work'?'LOS!':(p.k==='warm'?'Aufwärmen':(p.k==='cool'?'Abkühlen':'Erholung')))+'</div>'+
 '<div style="font-family:var(--fd);font-size:34px;font-weight:700;color:'+col+'">'+p.label+'</div>'+
 '<div id="spcd" style="font-family:var(--fd);font-size:120px;line-height:1;font-weight:800;color:'+col+'">'+fmt(p.secs)+'</div>'+
 '<p class="sm">'+p.hint+'</p>'+
 '<p class="sm">'+(nx?'Danach: '+nx.label+' ('+fmt(nx.secs)+')':'Danach: Ende')+'</p>'+
 '<div class="ctl"><button class="btn" id="sppa" type="button">'+(SP.paused?'Weiter':'Pause')+'</button><button class="btn" id="spsk" type="button">Überspringen</button><button class="btn danger" id="spen" type="button">Beenden</button></div></div>';
 document.getElementById('sppa').addEventListener('click',function(){if(SP.paused){SP.paused=false;SP.end=performance.now()+SP.left}else{SP.paused=true;SP.left=SP.end-performance.now()}this.textContent=SP.paused?'Weiter':'Pause'});
 document.getElementById('spsk').addEventListener('click',sprintNext);
 document.getElementById('spen').addEventListener('click',function(){sprintClose(true)});
}
function sprintUpd(){var e=document.getElementById('spcd');if(!e||!SP)return;var r=SP.paused?SP.left/1000:(SP.end-performance.now())/1000;e.textContent=fmt(Math.max(0,Math.ceil(r)))}
function sprintClose(early){
 if(!SP)return;
 var d=SP.done,n=SP.sprints;clearInterval(SP.timer);try{if(SP.wake)SP.wake.release()}catch(e){}
 SP=null;var o=document.getElementById('sprt');if(o)o.parentNode.removeChild(o);document.body.style.overflow='';
 if(!early)beep(3,990);
 try{d(n)}catch(e){}
}
function renderPlyo(){
 var w=wk(),p=w.plyo,st=plyoState(),total=0,doneN=0,out=S.penv==='out',rot=!!S.prot;
 var pn=S.history.filter(function(h){return h.type==='plyo'}).length,light=rot?isDL():((pn%4===3)||isDL());
 var list;
 if(rot){list=rotList(out)}
 else{
  list=(out?OUTDOOR[p.id]:p.ex).filter(function(e){return (e.n!=='Box Jumps'&&e.n!=='Drop Jumps')||(S.box&&S.box.on)});
  if(S.ball.on)list=list.filter(function(e){return !e.dev}).concat(BALLX[S.ps-1].map(function(e){var m=S.ball.type==='slam'&&SLAMMAP[e.n];return m?Object.assign({},e,m):e})).concat(list.filter(function(e){return e.dev}));
 }
 var cset=rot?(S.prw===3?3:2):(S.ps<3?2:3);
 if(!out){var pe={n:'Pallof Press',pallof:1,sets:cset,reps:'8 je Seite',rest:45,cue:'Kabel seitlich auf Brusthöhe, Hände vor der Brust, Arme nach vorn drücken und 2 Sekunden halten. Der Rumpf dreht nicht mit.'};if(rot){list=list.concat([pe])}else{var dv=list.filter(function(e){return e.dev});list=list.filter(function(e){return !e.dev}).concat([pe]).concat(dv)}}
 if(out)list=list.concat([{n:'Suitcase Carry',carry:1,sets:cset,reps:'20 m je Seite',rest:60,cue:'Gewicht in einer Hand seitlich tragen, aufrecht bleiben, Schultern waagerecht, nicht zur Seite lehnen. Danach die Hand wechseln.'}]);
 if(rot){var spi=-1;list.forEach(function(e,i){if(spi<0&&e.spr)spi=i});if(spi>=0){var spe=list.splice(spi,1)[0];list.push(spe)}}
 list=list.map(function(e){return light?Object.assign({},e,{sets:Math.max(rot?1:2,e.sets-1)}):e});
 var contacts=0;list.forEach(function(e){if(e.cps)contacts+=e.sets*e.cps});
 var dm=modeBy(S.mode);if(['bike','row','air'].indexOf(dm.id)<0)dm=modeBy('bike');
 function hn(e){return e.dev?('Sprint auf '+dm.n):(e.n==='Box Jumps'?'Box Jumps '+S.box.h+' cm':(e.stp?e.n+' Stufe '+S.step.h+' cm':(e.ball?e.n+' '+S.ball.kg+' kg':(e.carry?e.n+' '+S.carry+' kg':(e.pallof?e.n+' Kabel '+S.pallof+' kg':e.n)))))}
 var sp=sprintSpec(list,out,dm);
 var sp=sprintSpec(list,out,dm);
 var ex=list.map(function(e,i){
  var nm=e.dev?('Sprint auf '+dm.n):(e.n==='Box Jumps'?'Box Jumps ('+S.box.h+' cm)':(e.stp?e.n+' (Stufe '+S.step.h+' cm)':(e.ball?e.n+' ('+ballKg(e.n)+' kg)':(e.carry?e.n+' ('+S.carry+' kg)':(e.pallof?e.n+' (Kabel, '+S.pallof+' kg)':e.n))))),cue=e.dev?dm.tip.spr:e.cue;
  total+=e.sets;var sets='';
  for(var k=0;k<e.sets;k++){var key=i+'-'+k,on=!!st.done[key];if(on)doneN++;sets+='<button class="setbtn" type="button" data-k="'+key+'" data-r="'+e.rest+'" aria-pressed="'+on+'" aria-label="'+nm+' Satz '+(k+1)+'">'+(k+1)+'</button>'}
  return '<div class="ex"><div class="nm">'+nm+' · '+e.sets+' × '+e.reps+'</div><div class="sm">'+cue+' Pause '+e.rest+' s.</div><div class="sets">'+sets+'</div></div>';
 }).join('');
 var rd=[['gut','Beine frisch'],['mittel','Mittel'],['muede','Müde']].map(function(r){return '<button class="chipbtn" type="button" data-rd="'+r[0]+'" aria-pressed="'+(st.ready===r[0])+'">'+r[1]+'</button>'}).join('');
 var warn=st.ready==='muede'?'<p class="msg" style="margin:0">Bei müden Beinen heute nur die lockere Cardio-Einheit oder Mobilität. Plyo auf frischen Beinen bringt mehr und belastet die Gelenke weniger.</p>':'';
 var envb='<div class="chiprow"><button class="chipbtn" type="button" data-pe="in" aria-pressed="'+(!out)+'">Indoor</button><button class="chipbtn" type="button" data-pe="out" aria-pressed="'+out+'">Outdoor</button></div>';
 envb+='<div class="sm">Ablauf</div><div class="chiprow"><button class="chipbtn" type="button" data-pm="1" aria-pressed="'+rot+'">Rotation A/B/C</button><button class="chipbtn" type="button" data-pm="0" aria-pressed="'+(!rot)+'">Stufen 1–5 (alt)</button></div>';
 if(rot){
  envb+='<div class="sm">Woche im Zyklus</div><div class="chiprow">'+[1,2,3,4].map(function(i){return '<button class="chipbtn" type="button" data-rw="'+i+'" aria-pressed="'+(S.prw===i)+'">'+i+' · '+RWN[i-1]+'</button>'}).join('')+'</div>';
  envb+='<div class="sm">Niveau</div><div class="chiprow">'+[1,2,3].map(function(i){return '<button class="chipbtn" type="button" data-rl="'+i+'" aria-pressed="'+(S.prl===i)+'">'+i+' · '+RLN[i-1]+'</button>'}).join('')+'</div>';
  if(!out)envb+='<div class="sm">Koordinationsleiter</div><div class="chiprow"><button class="chipbtn" type="button" data-ld="1" aria-pressed="'+(!!S.ladder.on)+'">Vorhanden</button><button class="chipbtn" type="button" data-ld="0" aria-pressed="'+(!S.ladder.on)+'">Ohne Leiter</button></div>';
  if(!out)envb+='<div class="sm">Niedrige Stufe für Drop Jumps (20–40 cm)</div><div class="chiprow"><button class="chipbtn" type="button" data-sp="1" aria-pressed="'+(!!S.step.on)+'">Vorhanden</button><button class="chipbtn" type="button" data-sp="0" aria-pressed="'+(!S.step.on)+'">Ohne Stufe</button></div>'+(S.step.on?'<div class="sm">Höhe der Stufe</div><div class="chiprow">'+[20,30,40].map(function(h){return '<button class="chipbtn" type="button" data-sph="'+h+'" aria-pressed="'+(S.step.h===h)+'">'+h+' cm</button>'}).join('')+'</div>':'');
 }
 var HTS=[[51,'51 cm (20")'],[61,'61 cm (24")'],[76,'76 cm (30")']];
 if(!out)envb+='<div class="sm">Plyo-Box</div><div class="chiprow"><button class="chipbtn" type="button" data-bx="1" aria-pressed="'+(!!S.box.on)+'">Vorhanden</button><button class="chipbtn" type="button" data-bx="0" aria-pressed="'+(!S.box.on)+'">Ohne Box</button></div>'+(S.box.on?'<div class="sm">Boxhöhe (deine Box: 3 Seiten)</div><div class="chiprow">'+HTS.map(function(h){return '<button class="chipbtn" type="button" data-bh="'+h[0]+'" aria-pressed="'+(S.box.h===h[0])+'">'+h[1]+'</button>'}).join('')+'</div>':'');
 if(!out)envb+='<div class="sm">Gewicht Pallof Press am Kabel (kg)</div><div class="chiprow"><input id="pallofkg" type="number" inputmode="decimal" min="2" max="80" step="0.5" value="'+S.pallof+'" style="width:90px" aria-label="Gewicht Pallof Press in Kilogramm"></div>';
 if(out)envb+='<div class="sm">Gewicht Suitcase Carry (kg)</div><div class="chiprow"><input id="carrykg" type="number" inputmode="decimal" min="2" max="80" step="0.5" value="'+S.carry+'" style="width:90px" aria-label="Gewicht Suitcase Carry in Kilogramm"></div>';
 envb+='<div class="sm">Medizinball (Würfe und Rotation)</div><div class="chiprow"><button class="chipbtn" type="button" data-bl="1" aria-pressed="'+(!!S.ball.on)+'">Vorhanden</button><button class="chipbtn" type="button" data-bl="0" aria-pressed="'+(!S.ball.on)+'">Ohne Ball</button></div>'+(S.ball.on?'<div class="sm">Ballart</div><div class="chiprow"><button class="chipbtn" type="button" data-bt="slam" aria-pressed="'+(S.ball.type==='slam')+'">Slam Ball</button><button class="chipbtn" type="button" data-bt="wall" aria-pressed="'+(S.ball.type==='wall')+'">Wall Ball</button></div><div class="sm">'+(S.ball.type==='slam'?'Gewicht Overhead-Slam':'Gewicht des Balls')+'</div><div class="chiprow">'+BALLKG.map(function(k){return '<button class="chipbtn" type="button" data-bk="'+k+'" aria-pressed="'+(S.ball.kg===k)+'">'+k+' kg</button>'}).join('')+'</div>'+(S.ball.type==='slam'?'<div class="sm">Gewicht Rotations-Slam</div><div class="chiprow">'+BALLKG.map(function(k){return '<button class="chipbtn" type="button" data-bk2="'+k+'" aria-pressed="'+(S.ball.kg2===k)+'">'+k+' kg</button>'}).join('')+'</div>':'')+'<p class="sm">'+(S.ball.type==='slam'?'Slam Ball: auf festen Boden werfen (draußen oder Gummimatte), viel Platz um dich herum.':'Wall Ball: nur an einer stabilen Wand, mit viel Platz um dich herum.')+'</p>':'');
 var wu=out?'Aufwärmen: 8 Min zügig gehen oder locker traben, 10 Beinpendel je Seite, 5 Kniebeugen ohne Gewicht. Im Winter länger aufwärmen und auf Glätte achten.':'Aufwärmen: 5 Min Rad oder Seilspringen, 10 Beinpendel je Seite, 5 Kniebeugen ohne Gewicht.';
 var head;
 if(rot){
  var rt=RTYPES[S.pri];
  head='<p class="sm"><b>Plyo Typ '+rt.t+' · '+rt.n+'</b> · Woche '+S.prw+' von 4 ('+RWN[S.prw-1]+') · Niveau '+S.prl+' von 3 ('+RLN[S.prl-1]+'). Ca. <b>'+contacts+' Bodenkontakte</b> für die Beine, Sprints und Würfe nicht mitgezählt.'+(S.prw===4?' <b>Entlastungswoche:</b> wenige Übungen, locker und schnell.':'')+(light?' <b>Deload:</b> ein Satz weniger.':'')+'</p><p class="sm">Der Typ wechselt jede Woche (A Vertikal, B Horizontal, C Seitlich). Nach drei Aufbauwochen folgt eine Entlastungswoche. Nach einem vollständigen Zyklus mit guten Einheiten steigt das Niveau.</p>';
 }else{
  head='<p class="sm"><b>Plyo: Stufe '+S.ps+' von '+PST.length+' ('+PSN[S.ps-1]+').</b> Zwei gute Einheiten in Folge (alle Sätze, Beine nicht müde) bringen die nächste Stufe'+(S.pok?' (bisher '+S.pok+')':'')+'.'+(light?' <b>Diese Einheit ist leichter</b> (jede vierte, zur Erholung).':'')+'</p>';
 }
 $('#tab-plyo').innerHTML=(isDL()?'<p class="sm"><b>Deload-Woche:</b> Plyo mit einem Satz weniger und lockerer Ausführung. '+(rot?'Typ, Woche und Niveau bleiben, wie sie sind.':'Die Stufe bleibt, wie sie ist.')+'</p>':'')+head+'<p class="lead">Qualität vor Menge. Volle Pausen, weiche Landungen, rutschfester Boden. Wenn möglich mindestens 48 Stunden vor Kniebeuge oder Kreuzheben.</p>'+envb+
 '<article class="card"><div class="row"><span class="tag hard">Plyo</span>'+(isDone(p.id)?'<span class="done">✓ erledigt</span>':'')+'</div><h3>'+p.title+'</h3><p class="sm">'+wu+'</p><div><div class="sm" style="margin-bottom:6px">Wie fühlen sich die Beine an?</div><div class="ready">'+rd+'</div></div>'+warn+ex+(sp?'<div><button class="btn" id="sprt-go" type="button">Sprint-Timer starten ('+sp.sets+' × '+sp.work+' s)</button><p class="sm">'+sp.wlab+' '+fmt(sp.warm)+', dann '+sp.sets+' Sprints mit '+sp.rest+' s Pause, danach '+fmt(sp.cool)+' Ausfahren. Läuft von allein weiter, mit Signalton.</p></div>':'')+
 '<button class="btn primary" id="plyo-save" type="button">Einheit speichern ('+doneN+'/'+total+' Sätze)</button></article>';
 $$('#tab-plyo .setbtn').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k;if(st.done[k]){delete st.done[k];stopRest()}else{st.done[k]=1;startRest(parseInt(b.dataset.r,10))}renderPlyo()})});
 if($('#sprt-go'))$('#sprt-go').addEventListener('click',function(){sprintStart(sp,function(n){for(var k=0;k<n&&k<list[sp.idx].sets;k++)st.done[sp.idx+'-'+k]=1;renderPlyo()})});
 $$('#tab-plyo [data-rd]').forEach(function(b){b.addEventListener('click',function(){st.ready=b.dataset.rd;renderPlyo()})});
 $$('#tab-plyo [data-bx]').forEach(function(b){b.addEventListener('click',function(){S.box.on=b.dataset.bx==='1';save();PS.week=0;renderPlyo()})});
 $$('#tab-plyo [data-ld]').forEach(function(b){b.addEventListener('click',function(){S.ladder.on=b.dataset.ld==='1';save();PS.week=0;renderPlyo()})});
 $$('#tab-plyo [data-sp]').forEach(function(b){b.addEventListener('click',function(){S.step.on=b.dataset.sp==='1';save();PS.week=0;renderPlyo()})});
 $$('#tab-plyo [data-sph]').forEach(function(b){b.addEventListener('click',function(){S.step.h=parseInt(b.dataset.sph,10);save();renderPlyo()})});
 $$('#tab-plyo [data-pm]').forEach(function(b){b.addEventListener('click',function(){S.prot=b.dataset.pm==='1';save();PS.week=0;stopRest();renderAll()})});
 $$('#tab-plyo [data-rw]').forEach(function(b){b.addEventListener('click',function(){S.prw=parseInt(b.dataset.rw,10);save();PS.week=0;renderPlyo()})});
 $$('#tab-plyo [data-rl]').forEach(function(b){b.addEventListener('click',function(){S.prl=parseInt(b.dataset.rl,10);save();PS.week=0;renderPlyo()})});
 if($('#pallofkg'))$('#pallofkg').addEventListener('change',function(){var v=parseFloat(String(this.value).replace(',','.'));if(v>=2&&v<=80){S.pallof=Math.round(v*2)/2;save();PS.week=0;renderPlyo()}else{this.value=S.pallof}});
 if($('#carrykg'))$('#carrykg').addEventListener('change',function(){var v=parseFloat(String(this.value).replace(',','.'));if(v>=2&&v<=80){S.carry=Math.round(v*2)/2;save();PS.week=0;renderPlyo()}else{this.value=S.carry}});
 $$('#tab-plyo [data-bl]').forEach(function(b){b.addEventListener('click',function(){S.ball.on=b.dataset.bl==='1';save();PS.week=0;renderPlyo()})});
 $$('#tab-plyo [data-bt]').forEach(function(b){b.addEventListener('click',function(){S.ball.type=b.dataset.bt;save();PS.week=0;renderPlyo()})});
 $$('#tab-plyo [data-bk2]').forEach(function(b){b.addEventListener('click',function(){S.ball.kg2=parseInt(b.dataset.bk2,10);save();renderPlyo()})});
 $$('#tab-plyo [data-bk]').forEach(function(b){b.addEventListener('click',function(){S.ball.kg=parseInt(b.dataset.bk,10);save();renderPlyo()})});
 $$('#tab-plyo [data-bh]').forEach(function(b){b.addEventListener('click',function(){S.box.h=parseInt(b.dataset.bh,10);save();renderPlyo()})});
 $$('#tab-plyo [data-pe]').forEach(function(b){b.addEventListener('click',function(){S.penv=b.dataset.pe;save();stopRest();renderPlyo()})});
 $('#plyo-save').addEventListener('click',function(){
  if(!doneN)return;
  var ent={id:Date.now(),ts:new Date().toISOString(),type:'plyo',sid:p.id,week:rot?null:S.ps,title:p.title,sets:{done:doneN,total:total},ready:st.ready||null,env:S.penv,box:(!out&&S.box&&S.box.on)?S.box.h:null,exs:list.map(function(e,i){var n=0;for(var k=0;k<e.sets;k++)if(st.done[i+'-'+k])n++;return {n:hn(e),sets:e.sets,done:n}})};
  if(rot){ent.rot={t:RTYPES[S.pri].t,w:S.prw,l:S.prl};ent.contacts=contacts}
  S.history.unshift(ent);
  var okS=doneN===total&&st.ready!=='muede';
  S.history[0].prog=rot?progRot(okS):progPlyo(okS);
  save();PS={week:0,env:S.penv,done:{},ready:''};stopRest();tab='log';renderAll();openShare(S.history[0]);
 });
}
function progPlyo(ok){
 fixProg();
 if(isDL())return 'Deload-Woche: die Stufe bleibt, wie sie ist.';
 if(!ok){S.pok=0;return 'Stufe '+S.ps+' wird wiederholt. Für den Aufstieg: alle Sätze und Beine nicht müde.'}
 S.pok++;
 if(S.pok>=2&&S.ps<PST.length){S.ps++;S.pok=0;return 'Zweimal gut in Folge. Nächste Stufe: '+S.ps+' ('+PSN[S.ps-1]+').'}
 if(S.ps>=PST.length)return 'Letzte Stufe, halte die Qualität.';
 return 'Gut. Noch eine gute Einheit bis zur nächsten Stufe.';
}
function dateStr(ts){try{return new Date(ts).toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}catch(e){return ts}}
var delArm=null;
function renderLog(){
 if(!S.history.length){$('#tab-log').innerHTML='<p class="lead">Noch keine Einheiten. Nach jeder Einheit speicherst du Ø- und Max-Puls pro Block hier.</p>';return}
 $('#tab-log').innerHTML=S.history.map(function(h){
  var body='';
  if(h.type==='cardio'){
   if(h.blocks&&h.blocks.length){body='<div class="blk">'+h.blocks.map(function(b){return '<span>'+(h.kind==='3030'?'Satz ':'Block ')+b.blk+'</span><span>Ø '+(b.avg==null?'–':b.avg)+' · Max '+(b.max==null?'–':b.max)+(b.last2!=null?' · letzte 2 Min '+b.last2:'')+(b.watt!=null?' · '+b.watt+' W':'')+'</span>'}).join('')+'</div>'}
   else if(h.overall){body='<p class="sm">Ø '+h.overall.avg+' · Max '+h.overall.max+' bpm'+(h.bandSec!=null&&h.mainSec?' · '+Math.round(h.bandSec/h.mainSec*100)+' % im Band':'')+'</p>'}
  }else{body='<p class="sm">'+h.sets.done+' von '+h.sets.total+' Sätzen'+(h.contacts?' · ca. '+h.contacts+' Kontakte':'')+(h.ready?' · Beine: '+({gut:'frisch',mittel:'mittel',muede:'müde'}[h.ready]||h.ready):'')+'</p>'}
  return '<article class="card log"><div class="row"><span class="tag '+(h.type==='plyo'?'hard':(h.kind==='z2'?'easy':'hard'))+'">'+(h.type==='plyo'?'Plyo':'Cardio')+'</span><span class="sm">'+dateStr(h.ts)+'</span></div><h3>'+h.title+stgL(h)+(h.mode?' · '+modeBy(h.mode).n:'')+(h.damp?' · Dämpfer '+h.damp:'')+(h.env==='out'?' · Outdoor':'')+'</h3>'+body+'<div><button class="btn small" type="button" data-sh="'+h.id+'">Als Bild teilen</button> <button class="btn small ghost danger" type="button" data-del="'+h.id+'">'+(delArm===h.id?'Wirklich löschen?':'Löschen')+'</button></div></article>';
 }).join('');
 $$('#tab-log [data-sh]').forEach(function(b){b.addEventListener('click',function(){var id=parseInt(b.dataset.sh,10);var e=S.history.filter(function(h){return h.id===id})[0];if(e)openShare(e)})});
 $$('#tab-log [data-del]').forEach(function(b){b.addEventListener('click',function(){var id=parseInt(b.dataset.del,10);if(delArm===id){S.history=S.history.filter(function(h){return h.id!==id});delArm=null;save()}else{delArm=id}renderLog()})});
}
function renderInfo(){
 var rows=[['Z1 Warm-up',50,60],['Z2 Leicht',60,70],['Z3 Aerob',70,80],['Z4 Intensiv',80,90],['Z5 Maximal',90,100]].map(function(z){return '<tr><td>'+z[0]+'</td><td>'+z[1]+'–'+z[2]+' %</td><td>'+bpmAt(z[1])+'–'+bpmAt(z[2])+' bpm</td></tr>'}).join('');
 $('#tab-info').innerHTML='<article class="card"><h3>Maximalpuls</h3><div class="field"><label for="hfmax">HFmax</label><input id="hfmax" type="number" inputmode="numeric" min="140" max="230" value="'+S.hfmax+'"><span class="sm">bpm</span></div><p class="sm">Startwert 188 bpm, aus den Zonengrenzen deiner Garmin-Uhr abgeleitet. Das ist eine Schätzung. Ersetze ihn durch den höchsten Wert aus einem echten Maximaltest, sobald du ihn hast.</p><table><tr><th>Zone</th><th>% HFmax</th><th>bpm</th></tr>'+rows+'</table></article>'+
 '<article class="card"><h3>Krafttage</h3><p class="sm">Gestern, heute und morgen kommen direkt aus deinem Kraft-Plan (Rotation und erledigte Einheiten). Hier legst du nur fest, an welchen Wochentagen du Kraft trainierst.</p><div class="sm">Trainingstage</div><div class="chiprow">'+[1,2,3,4,5,6,0].map(function(d){return '<button class="chipbtn" type="button" data-td="'+d+'" aria-pressed="'+(S.tdays.indexOf(d)>=0)+'">'+['So','Mo','Di','Mi','Do','Fr','Sa'][d]+'</button>'}).join('')+'</div></article>'+
 '<article class="card"><h3>Anleitung: Wochenablauf</h3><ul class="tips"><li><b>Pro Woche:</b> 3 Krafttage, dazu höchstens 2 harte Einheiten (1 Intervalle, 1 Plyo/Sprint) und 1–2 lockere Einheiten (Zone 2, 30–45 Min).</li><li><b>Intervalle</b> bringen die VO2max und haben Vorrang. <b>Plyo/Sprint</b> ist optional, nimm es nur auf frischen Beinen.</li><li><b>Nach Bank oder Schulterdrücken:</b> passt eine harte Einheit (Intervalle oder Plyo).</li><li><b>Nach Kniebeuge oder Kreuzheben:</b> nur locker oder frei.</li><li><b>Vor Kniebeuge oder Kreuzheben:</b> nur locker, ideal 48 Stunden Abstand zu harten Einheiten.</li><li><b>Beine müde:</b> Zone 2 oder frei, auch bei Lust auf hart.</li><li><b>Schon 2 harte Einheiten in der Woche:</b> danach nur noch Zone 2.</li><li><b>Am selben Tag wie Kraft:</b> erst Kraft, dann mindestens 3 Stunden Pause, danach nur locker oder Intervalle auf dem BikeErg.</li><li><b>Beispiel:</b> Mo Kraft, Di locker, Mi Kraft, Do Intervalle, Fr Kraft, Sa Plyo oder locker, So frei. Die Rotation verschiebt die Woche, die Markierungen im Cardio-Tab zeigen, was passt.</li></ul></article>'+
 '<article class="card"><h3>Passend zum 5/3/1-Plan</h3><ul class="tips"><li>Die Kraftlifts haben Vorrang. Wähle das Cardio-Gerät nach dem Krafttag davor und danach, die Markierung in „Cardio“ hilft dabei.</li><li>Zusätzlich zu den 3 Krafttagen höchstens 2 harte Einheiten pro Woche: 1 Intervalleinheit und 1 Plyo- oder Sprinteinheit. Alles andere bleibt locker.</li><li>Lockere Einheiten passen zwischen die Krafttage und an Bank- und Schulterdrücken-Tage.</li><li>Harte Einheiten möglichst nicht am Vortag von Kniebeuge oder Kreuzheben und nicht direkt danach. Ideal sind 48 Stunden Abstand, sonst ein Gerät mit wenig Beinbelastung.</li><li>Im Anchor mit hartem Cardio das Zubehör auf 25–50 Wiederholungen je Kategorie senken.</li></ul></article>'+
 '<article class="card"><h3>Progression</h3><ul class="tips"><li><b>Intervalle:</b> 7 Stufen von 6 × 1 Min bis 5 × 4 Min mit mehr Watt. Sind alle Blöcke im Ziel (ab 2-Min-Blöcken zählt der Puls), folgt die nächste Stufe. Zweimal nicht im Ziel: eine Stufe zurück.</li><li><b>Lockere Einheit:</b> 35 bis 60 Min, jeweils 5 Min mehr, wenn der Puls im Band blieb.</li><li><b>Plyo (Rotation):</b> Die Einheit wechselt jede Woche zwischen A Vertikal, B Horizontal und C Seitlich. Pogo-Hops, Squat Jumps und Sprint sind immer dabei. Drei Aufbauwochen (etwa 60, 80 und 90 Bodenkontakte), dann eine Entlastungswoche mit etwa 30. Nach einem Zyklus mit guten Einheiten steigt das Niveau (Basis, Aufbau, Reaktiv). Leiter und niedrige Stufe schaltest du ein, sobald du sie hast; ohne sie gibt es Ersatzübungen. Drop Jumps kommen erst auf Niveau 3 und nur mit Stufe. Der alte Ablauf mit 5 Stufen ist weiter wählbar. Zusatzgewicht bringt beim Plyo laut Studien nichts.</li><li><b>Medizinball:</b> Im Plyo-Tab einschalten, dann kommen Slams, Rotationswürfe und Scoop Toss als Block dazu, passend zur Stufe. Gut für Golf, Wurf und Rotation.</li><li><b>Rumpf:</b> Indoor gibt es den Pallof Press am Kabel (Gewicht einstellbar), outdoor den Suitcase Carry.</li><li><b>Stufe wählen:</b> Die Chips oben ändern die Stufe von Hand.</li></ul></article>'+
 '<article class="card"><h3>Grundlagen</h3><ul class="tips"><li><b>Protokolle:</b> Tactical Barbell (erst aerobe Basis, dann spezifische Intervalle), Wendler (leichte bis mittlere Konditionierung zwischen den Krafttagen, nicht jede Einheit bis zur Erschöpfung) und Jailhouse Strong Intervals (kurze Intervalle wie 20 s hart, 20 s Pause, dazu Sprints). Daraus: 1–2 lockere Einheiten, 1 Intervalltag, kurze Sprints am Plyo-Tag.</li><li><b>Formate:</b> Alle Intervallformate steigern die VO2max, die Unterschiede sind klein (Meta-Analysen 2021 und 2025). Lange Blöcke ab 2 Min bringen die meiste Zeit nahe VO2max (Schoenmakers 2026). In einer Studie mit gut Trainierten steigerte 4 × 4 Min die VO2max stärker als zwei Sprintformate (Hov 2022).</li><li><b>Kurze Intervalle:</b> Bei 30-s-Intervallen liegt die Zeit nahe VO2max trotz hohem Puls unter der von 3-Min-Intervallen (Fleckenstein 2025). Der Puls täuscht dort, steuere nach Watt.</li><li><b>Sprints bis 10 s:</b> Sie wirkten ähnlich wie andere Intervalle (Boullosa 2022) und beeinträchtigten Kraft und Sprungkraft nicht (Ferraro-Farro 2026). Deshalb liegen sie am Plyo-Tag.</li><li><b>Kraft und Ausdauer zusammen:</b> Maximalkraft und Muskelaufbau bleiben weitgehend erhalten. Die Explosivkraft kann leiden, vor allem bei Kraft und Cardio in derselben Einheit (Schumann 2021). Die Beinkraft von Männern war in einer Meta-Analyse leicht gebremst (Huiberts 2023). Darum: 1 harte Einheit pro Woche, Kraft zuerst, getrennt trainieren.</li><li><b>Grenzen:</b> Die Studien beruhen meist auf jüngeren Sportlern und Mittelwerten. Wendler legt harte Konditionierung eher auf Beintage, die Studien sprechen für getrennte Einheiten. Hier gilt: getrennte Tage, wenn möglich.</li></ul></article>'+
 '<article class="card"><h3>Brustgurt und Uhr</h3><ul class="tips"><li>Der Gurt muss Bluetooth senden (Garmin HRM-Dual, Polar H10 und ähnliche). Chrome auf Android oder am Computer ist nötig, iPhone-Safari kann kein Web Bluetooth.</li><li>Öffne die Seite direkt im Browser. In eingebetteten Ansichten blockiert der Browser Bluetooth manchmal.</li><li>Der HRM-Dual sendet meistens Bluetooth und ANT+ gleichzeitig. Verbindet das Telefon nicht, trenne den Gurt kurz in den Bluetooth-Einstellungen der Uhr.</li><li>Alternativ kann die Forerunner den Puls per Bluetooth übertragen (in den Herzfrequenz-Optionen der Uhr, je nach Menü „Herzfrequenz übertragen“).</li><li>Ohne Gurt trägst du Ø- und Max-Puls nach der Einheit von Hand ein.</li></ul></article>'+
 '<article class="card"><h3>Daten</h3><p class="sm">Der Verlauf liegt nur in diesem Browser auf diesem Gerät.</p><button class="btn" id="exp" type="button">Daten anzeigen und kopieren</button><textarea id="expt" readonly hidden aria-label="Exportierte Daten"></textarea></article>';
  $$('#tab-info [data-td]').forEach(function(b){b.addEventListener('click',function(){var d=parseInt(b.dataset.td,10),i=S.tdays.indexOf(d);if(i>=0){if(S.tdays.length>1)S.tdays.splice(i,1)}else S.tdays.push(d);save();renderAll()})});
$('#hfmax').addEventListener('change',function(){var v=parseInt(this.value,10);if(v>=140&&v<=230){S.hfmax=v;save();renderAll()}});
 $('#exp').addEventListener('click',function(){var t=$('#expt');t.value=JSON.stringify(S.history,null,1);t.hidden=false;t.select();try{navigator.clipboard.writeText(t.value)}catch(e){}});
}
function renderAll(){
 $$('#tabs .tab').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.tab===tab))});
 ['cardio','plyo','log','info'].forEach(function(t){$('#tab-'+t).hidden=(t!==tab)});
 $('#weeks').hidden=(tab!=='cardio'&&tab!=='plyo');
 renderWeeks();paintHR();
 if(tab==='cardio')renderCardio();else if(tab==='plyo')renderPlyo();else if(tab==='log')renderLog();else renderInfo();
}
$$('#tabs .tab').forEach(function(b){b.addEventListener('click',function(){tab=b.dataset.tab;if(tab!=='plyo')stopRest();renderAll()})});
window.ENDU={go:function(t){S=load();fixS();tab=t;if(t!=='plyo')stopRest();renderAll()},share:function(h,cb){SHCB=cb||null;openShare(h)},show:function(){S=load();fixS();renderAll()},reload:function(){S=load();fixS();renderAll()}};
})();
