// Modo de entrenamiento en vivo: serie por serie, con cronómetro de descanso.
// El estado en curso se guarda aparte (LK2) para poder cerrar la app y continuar.
const LK2='forja-live-v1';let LV=null,lvT=null,AC=null,WL=null,lvSec=-1;
function lvSteps(s){const tr=W[parse(s).getDay()];if(!tr)return[];const r=plan(progWeek(s))[0],out=[];for(let c=0;c<4;c++)for(let k=0;k<r[c];k++){out.push({c,k,n:r[c],e:2*c});out.push({c,k,n:r[c],e:2*c+1})}return out}
function lvLoad(){try{return JSON.parse(localStorage.getItem(LK2)||'null')}catch(e){return null}}
function lvSave(){try{if(LV)localStorage.setItem(LK2,JSON.stringify(LV));else localStorage.removeItem(LK2)}catch(e){}}
const exKey=(d,e)=>d.alt[e[0]]?e[0]+'~alt':e[0];
const mmss=ms=>{const s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+':'+pad(s%60)};
function beep(f,len){try{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f||880;g.gain.setValueAtTime(.0001,AC.currentTime);g.gain.exponentialRampToValueAtTime(.25,AC.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+(len||.18));o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+(len||.18)+.02)}catch(e){}}
async function wake(on){try{if(on&&navigator.wakeLock&&!WL){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}else if(!on&&WL){await WL.release();WL=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!$('live').hidden&&document.visibilityState==='visible'){wake(true);renderLive()}});
function openLive(s){if(!isTrain(s)||s>today())return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}
const st=lvSteps(s),d=get(s),done=new Set(d.done||[]),old=lvLoad();
if(old&&old.s===s)LV=old;else{let i=0;while(i<st.length&&done.has(i))i++;LV={s,i:Math.min(i,st.length-1),ph:'work',t0:Date.now(),kg:{},rp:{}};if(done.size>=st.length)LV.ph='sum'}
$('live').hidden=false;document.body.style.overflow='hidden';document.body.classList.add('ovl');wake(true);renderLive();clearInterval(lvT);lvT=setInterval(lvTick,250)}
function closeLive(){$('live').hidden=true;document.body.style.overflow='';document.body.classList.remove('ovl');clearInterval(lvT);wake(false);if(LV&&LV.ph==='sum'){LV=null}lvSave();renderToday()}
function lvTick(){if(!LV||$('live').hidden)return;sheetTick();const el=$('lvEl');if(el)el.textContent=mmss(Date.now()-LV.t0);
if(LV.ph!=='rest')return;const left=LV.until-Date.now(),sec=Math.ceil(left/1000);const b=$('rcT'),p=$('rcP');if(b)b.textContent=mmss(Math.max(0,left));if(p)p.style.strokeDashoffset=(691.15*(1-Math.max(0,left)/(LV.dur*1000))).toFixed(1);
if(sec<=3&&sec>0&&sec!==lvSec){lvSec=sec;beep(660,.1)}
if(left<=0){lvSec=-1;beep(990,.35);buzz([90,60,90]);LV.ph='work';lvSave();renderLive()}}
// Peso sugerido según la última sesión con peso de ese ejercicio, antes del día s.
// Sube 2,5 kg solo si todas las series llegaron al tope del rango. Devuelve {kg, up, t: consejo, why: motivo}, o null si no hay datos.
const LVUP=2.5;
function lvSuggest(key,e,s){if(NOKG.has(key))return null;
const kgOf=k=>{const d=days[k],a=((d.sets&&d.sets[key])||[]).filter(x=>x.kg>0),l=d.lifts&&d.lifts[key];return a.length?a:l&&l.kg>0?[l]:[]};
const k=Object.keys(days).filter(k=>k<s&&kgOf(k).length).sort().pop();if(!k)return null;
const all=(days[k].sets&&days[k].sets[key])||[],set=kgOf(k),kg=Math.max(...set.map(x=>Number(x.kg))),top=Number(e[3].match(/\d+/g)[1]);
const byHand=!all.some(x=>x.kg>0),n=all.length,miss=all.filter(x=>!(x.reps>=top)).length,stay=why=>({kg,up:false,t:'Repite '+fmt(kg)+' kg',why});
if(progWeek(s)===9)return stay('Semana de descarga');
if(byHand)return stay(set[0].reps>=top?'Solo anotaste tu mejor serie':'La última vez no llegaste a '+top);
if(miss)return stay(n===1?'La última vez no llegaste a '+top:'Te faltó llegar a '+top+' en '+miss+(miss===1?' serie':' series'));
if(ASIST.has(key))return stay('Llegaste a '+top+': prueba con menos ayuda');
return{kg:kg+LVUP,up:true,t:'Sube a '+fmt(kg+LVUP)+' kg',why:'Llegaste a '+top+(n===1?' en tu serie':' en las '+n+' series')}}
// Consejo de peso antes de la primera serie; después, la mejor serie de hoy. A la derecha, la mejor marca.
function lvHint(d,key,sets,sg,pb){const l=d.lifts[key]||{};let t,why;
if(sets.length){t=(l.kg>0?fmt(l.kg)+' kg × ':'')+(l.reps||'?')+(l.kg>0?'':' reps');why='Mejor serie de hoy'}
else if(sg){t=sg.t;why=sg.why}
else if(NOKG.has(key)){t='Sin peso';why='Anota solo las repeticiones'}
else{t='Primera vez';why='Elige un peso cómodo'}
return'<div class="lvhint"><div><b>'+t+'</b><small>'+why+'</small></div>'+(pb?'<div><b>'+fmt(pb.kg)+' × '+(Number(pb.reps)||'?')+'</b><small>Mejor marca</small></div>':'')+'</div>'}
function lvDefaults(d,key,e,sg){const sets=d.sets&&d.sets[key];const last=sets&&sets[sets.length-1],pb=prevBest(key,LV.s);
return{kg:LV.kg[key]!==undefined?LV.kg[key]:last?last.kg:sg?sg.kg:pb?Number(pb.kg):'',rp:LV.rp[key]!==undefined?LV.rp[key]:last?last.reps:sg&&sg.up?parseInt(e[3]):pb&&pb.reps?Number(pb.reps):parseInt(e[3])||10}}
function renderLive(){if(!LV)return;const s=LV.s,tr=W[parse(s).getDay()],st=lvSteps(s),d=get(s),done=new Set(d.done||[]),L='ABCD',[r,rir]=plan(progWeek(s));
const top='<div class="lvtop"><button class="ib" data-lv="exit" aria-label="Salir del modo en vivo">'+IC.x+'</button><div class="t"><b>'+tr.n+'</b><small><span id="lvEl" class="num">'+mmss(Date.now()-LV.t0)+'</span> · '+done.size+' de '+st.length+' series</small></div>'+(LV.ph!=='sum'?'<button class="btn ghost sm" data-lv="finish">Terminar</button>':'')+'</div><div class="bar lvprog"><i style="width:'+(100*done.size/st.length)+'%"></i></div>';
const cur=st[LV.i]||st[0];
const circ='<div class="circ">'+[0,1,2,3].map(c=>{const tot=2*r[c],dn=st.filter((x,i)=>x.c===c&&done.has(i)).length;return'<div class="'+(LV.ph!=='sum'&&cur.c===c?'on':'')+(dn===tot?' ok':'')+'"><b>'+L[c]+'</b>'+dn+'/'+tot+'</div>'}).join('')+'</div>';
let h=top+circ;
if(LV.ph==='work'){const e=tr.ex[cur.e],key=exKey(d,e),alt=!!d.alt[e[0]],sg=lvSuggest(key,e,s),df=lvDefaults(d,key,e,sg),pb=prevBest(key,s),sets=(d.sets&&d.sets[key])||[];
h+='<div class="lvex"><span class="lvcode">'+L[cur.c]+(cur.e%2+1)+' · vuelta '+(cur.k+1)+' de '+cur.n+'</span><button class="lvname" data-ficha="'+key+'">'+exName(alt?e[2]:e[1])+'</button><div class="lvmeta">'+e[3]+' repeticiones · deja '+rir.split(',')[0]+' en reserva</div>'+
'<button class="link" data-lv="alt"><span>'+(alt?'Volver a: '+e[1]:'Alternativa: '+e[2])+'</span>'+IC.r+'</button>'+
lvHint(d,key,sets,sg,pb)+
'<div class="step"><div class="stp"><small>Kilos</small><div class="r"><button data-lv="kg-" aria-label="Menos peso">−</button><input id="lvKg" inputmode="decimal" value="'+(df.kg===''?'':fmt(df.kg))+'" placeholder="0" aria-label="Kilos"><button data-lv="kg+" aria-label="Más peso">+</button></div></div>'+
'<div class="stp"><small>Repeticiones</small><div class="r"><button data-lv="r-" aria-label="Menos repeticiones">−</button><input id="lvRp" inputmode="numeric" value="'+df.rp+'" aria-label="Repeticiones"><button data-lv="r+" aria-label="Más repeticiones">+</button></div></div></div>'+
'<div class="sets">'+sets.map((x,i)=>'<span>S'+(i+1)+' · '+(x.kg>0?fmt(x.kg)+' kg × ':'')+x.reps+'</span>').join('')+'</div></div>'+
'<button class="btn full lvbig" data-lv="done">Serie hecha</button><div class="lvact"><button class="btn ghost" data-lv="back"'+(LV.i===0?' disabled':'')+'>Anterior</button><button class="btn ghost" data-lv="skip">Saltar</button></div>'}
else if(LV.ph==='rest'){const nx=st[LV.i],e=tr.ex[nx.e],key=exKey(d,e),left=LV.until-Date.now(),isT=LV.kind==='t';
h+='<div class="rest"><span class="lvmeta">'+(isT?'Cambio de ejercicio':'Descanso')+'</span><div class="rclock"><svg viewBox="0 0 230 230"><circle cx="115" cy="115" r="110" fill="none" style="stroke:var(--s2)" stroke-width="8"/><circle id="rcP" class="p" cx="115" cy="115" r="110" fill="none" style="stroke:var(--mu)" stroke-width="8" stroke-linecap="round" stroke-dasharray="691.15" stroke-dashoffset="'+(691.15*(1-Math.max(0,left)/(LV.dur*1000))).toFixed(1)+'"/></svg><b id="rcT" class="num">'+mmss(left)+'</b></div>'+
'<div class="radj"><button class="btn ghost" data-lv="m15">−15 s</button><button class="btn" data-lv="go">Seguir ya</button><button class="btn ghost" data-lv="p15">+15 s</button></div>'+
'<button class="nextup" data-ficha="'+key+'"><small>Sigue · '+L[nx.c]+(nx.e%2+1)+' · vuelta '+(nx.k+1)+' de '+nx.n+'</small><b>'+exName(d.alt[e[0]]?e[2]:e[1])+'</b><small>'+e[3]+' reps</small></button>'+
'<div class="rset"><span>'+(isT?'Cambio':'Descanso')+'</span><div class="seg">'+(isT?[0,15,30,45]:[60,90,120,150]).map(v=>'<button data-lv="set:'+v+'" aria-pressed="'+((isT?trsT():restT())===v)+'">'+v+' s</button>').join('')+'</div></div></div>'}
else{const sm=lvSummary();h+='<div class="summ"><p class="sub">Entrenamiento terminado</p><h2>'+(sm.cls==='full'?'Completo':sm.cls==='short'?'Versión corta':'Registrado')+'</h2>'+
'<div class="grid2"><div class="stat"><em>Duración</em><b>'+sm.dur+'</b></div><div class="stat"><em>Series</em><b>'+sm.n+'/'+st.length+'</b></div><div class="stat"><em>Volumen</em><b>'+r0(sm.vol)+' kg</b></div><div class="stat"><em>Récords</em><b>'+sm.prs.length+'</b></div></div>'+
(sm.prs.length?'<div class="card"><h3>Récords</h3><ul class="mlist">'+sm.prs.map(k=>'<li>'+EXN[k]+'<b>'+fmt(d.lifts[k].kg)+' kg</b></li>').join('')+'</ul></div>':'')+
(sm.cls?'':'<p class="sub">Para que cuente, completa los circuitos A y B.</p>')+'<button class="btn full lvbig" data-lv="close">Listo</button></div>'}
$('liveIn').innerHTML=h}
const restT=()=>cfg.rest>0?cfg.rest:90,trsT=()=>cfg.trs>=0?cfg.trs:15;
function lvSummary(){const s=LV.s,d=get(s),st=lvSteps(s),done=new Set(d.done||[]),r=plan(progWeek(s))[0];let vol=0;
for(const k in d.sets||{})d.sets[k].forEach(x=>{vol+=(Number(x.kg)||0)*(Number(x.reps)||0)});
const cdone=c=>st.filter((x,i)=>x.c===c&&done.has(i)).length/(2*r[c]);const all=done.size/st.length;
const cls=all>=.8?'full':cdone(0)>=.8&&cdone(1)>=.8?'short':null;
return{n:done.size,vol,cls,dur:mmss((LV.t1||Date.now())-LV.t0),prs:Object.keys(d.lifts).filter(k=>d.lifts[k]&&d.lifts[k].pr&&EXN[k])}}
function lvFinish(ev){const d=get(LV.s),sm=lvSummary();LV.t1=Date.now();LV.ph='sum';
if(sm.cls&&d.q.train!=='full')d.q.train=sm.cls==='full'?'full':(d.q.train||'short');saveDay(LV.s);lvSave();buzz([20,60,20]);renderLive()}
$('liveIn').addEventListener('change',ev=>{if(!LV||LV.ph!=='work')return;const d=get(LV.s),e=W[parse(LV.s).getDay()].ex[lvSteps(LV.s)[LV.i].e],key=exKey(d,e);
if(ev.target.id==='lvKg')LV.kg[key]=parseFloat(String(ev.target.value).replace(',','.'))||0;if(ev.target.id==='lvRp')LV.rp[key]=parseInt(ev.target.value)||0;lvSave()});
$('liveIn').addEventListener('click',ev=>{const t=ev.target.closest('[data-lv]');if(!t||t.disabled||!LV)return;const a=t.dataset.lv,s=LV.s,d=get(s),st=lvSteps(s),tr=W[parse(s).getDay()];
if(a==='exit'||a==='close')return closeLive();
if(a==='finish')return lvFinish(ev);
if(LV.ph==='rest'){if(a==='m15')LV.until-=15000;else if(a==='p15'){LV.until+=15000;LV.dur+=15}else if(a==='go'){LV.ph='work';lvSec=-1}else if(a.startsWith('set:')){const v=Number(a.slice(4));if(LV.kind==='t')cfg.trs=v;else cfg.rest=v;saveCfg();LV.until=Date.now()+v*1000;LV.dur=v}lvSave();buzz(8);return renderLive()}
const cur=st[LV.i],e=tr.ex[cur.e],key=exKey(d,e);
if(a==='kg-'||a==='kg+'||a==='r-'||a==='r+'){const ki=$('lvKg'),ri=$('lvRp');let kg=parseFloat(String(ki.value).replace(',','.'))||0,rp=parseInt(ri.value)||0;
if(a==='kg-')kg=Math.max(0,kg-2.5);if(a==='kg+')kg+=2.5;if(a==='r-')rp=Math.max(0,rp-1);if(a==='r+')rp++;LV.kg[key]=kg;LV.rp[key]=rp;ki.value=kg?fmt(kg):'';ri.value=rp;buzz(6);lvSave();return}
if(a==='alt'){d.alt[e[0]]=!d.alt[e[0]];saveDay(s);return renderLive()}
if(a==='back'){LV.i=Math.max(0,LV.i-1);lvSave();return renderLive()}
if(a==='skip'){if(LV.i>=st.length-1)return lvFinish(ev);LV.i++;lvSave();return renderLive()}
if(a==='done'){const kg=parseFloat(String($('lvKg').value).replace(',','.'))||0,rp=parseInt($('lvRp').value)||0;if(rp<1){toast('Anota cuántas repeticiones hiciste','red');return}
LV.kg[key]=kg;LV.rp[key]=rp;
{d.sets=d.sets||{};(d.sets[key]=d.sets[key]||[]).push({kg,reps:rp});d.done=Array.from(new Set((d.done||[]).concat([LV.i])));
const l=d.lifts[key]||(d.lifts[key]={}),was=!!l.pr;if(kg>0){if(!(l.kg>0)||kg>l.kg||(kg===l.kg&&rp>(l.reps||0))){l.kg=kg;l.reps=rp}}else if(!(l.kg>0)&&rp>(l.reps||0))l.reps=rp;
const pb=prevBest(key,s);l.pr=!!(l.kg>0&&pb&&l.kg>pb.kg);if(l.pr&&!was)toast('Nuevo récord: '+(d.alt[e[0]]?e[2]:e[1]).toLowerCase()+', '+fmt(l.kg)+' kg','gold')}
saveDay(s);buzz(18);const nd=new Set(d.done);let nx=LV.i+1;while(nx<st.length&&nd.has(nx))nx++;
if(nx>=st.length){let f=0;while(f<st.length&&nd.has(f))f++;if(f>=st.length){lvSave();return lvFinish(ev)}nx=f}
const isT=cur.e%2===0&&st[nx]&&st[nx].c===cur.c&&st[nx].k===cur.k,dur=isT?trsT():restT();LV.i=nx;
if(dur>0){LV.ph='rest';LV.kind=isT?'t':'r';LV.dur=dur;LV.until=Date.now()+dur*1000;lvSec=-1}else LV.ph='work';lvSave();renderLive()}});

