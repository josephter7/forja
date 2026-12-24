// Datos guardados en el dispositivo (localStorage). Todo vive en una sola clave.
// days['AAAA-MM-DD'] = {
//   q: {prot:[4 bool, comida hecha], snack, steps, sleep, train:'full'|'short'|null, prep, shop, review, next (dejó listo el día siguiente)},   (plan: versión anterior)
//   otro: [4 bool, comió otra cosa en vez de lo planeado],
//   listo: {tarea: true}   lo que ya preparó para el día siguiente,
//   w: peso, waist: cintura,
//   lifts: {clave: {kg, reps, pr}}   mejor serie del día por ejercicio (clave o clave~alt),
//   sets: {clave: [{kg, reps}]}      todas las series del modo en vivo,
//   done: [índices de pasos hechos en el modo en vivo], alt: {clave: true si usa la alternativa}, ts }
// cfg = {start: lunes de la semana 1, rest, trs (segundos de descanso), menu: {lunes: {d:[7][5 recetas], chk:{}}}, hrs: {m:[4 horas de comida], g: hora de entrenar, n: hora de dejar listo el día siguiente}, ts}
// inv: datos de la versión anterior con juego; se conservan sin usarlos.
const K='forja-heroe-v1';
let days={},cfg={},inv={},view=today(),saveT=null;
function load(){try{const o=JSON.parse(localStorage.getItem(K)||'{}');days=o.days||{};cfg=o.cfg||{};inv=o.inv||{}}catch(e){days={};cfg={};inv={}}}
function flush(){clearTimeout(saveT);saveT=null;try{localStorage.setItem(K,JSON.stringify({days,cfg,inv}))}catch(e){toast('No se pudo guardar en este dispositivo','red')}}
function persist(){clearTimeout(saveT);saveT=setTimeout(flush,300)}
addEventListener('pagehide',()=>{if(saveT)flush()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&saveT)flush()});
const get=s=>{if(!days[s])days[s]={};const d=days[s];d.q=d.q||{};d.q.prot=d.q.prot||[false,false,false,false];d.lifts=d.lifts||{};d.alt=d.alt||{};return d};
const saveDay=s=>{get(s).ts=Date.now();persist()};
const saveCfg=()=>{cfg.ts=Date.now();persist()};
const trained=s=>!!(days[s]&&days[s].q&&days[s].q.train);
