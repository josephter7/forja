// Pestaña Hoy: navegación por días, entrenamiento, lista de misiones y menú del día.
const MIS=[['plan','Comer según el plan','Las comidas de tu menú, sin extras'],['steps','Caminar 8.000 pasos','Suma también la caminata al gimnasio'],['sleep','Dormir 7 horas o más','La recuperación también cuenta']];

// Cuántas casillas tiene el día y cuántas están marcadas.
function dayStats(s){const d=days[s]||{},q=d.q||{},dow=parse(s).getDay();let t=8,n=protN(d)+(q.plan?1:0)+(q.steps?1:0)+(q.sleep?1:0)+(d.w>0?1:0);
if(W[dow]){t++;if(q.train)n++}if(dow===4){t++;if(q.prep)n++}if(dow===0){t+=2;n+=(q.shop?1:0)+(q.review?1:0)}return{n,t}}

const check=(k,t,on,dis,sub)=>'<button class="mrow" data-q="'+k+'" aria-pressed="'+!!on+'"'+(dis?' disabled':'')+'><span class="chk">'+IC.ok+'</span><span class="mt">'+t+(sub?'<small>'+sub+'</small>':'')+'</span></button>';

function renderWeek(){const m=monday(view),t=today();$('wk').innerHTML=[0,1,2,3,4,5,6].map(i=>{const s=addD(m,i),st=dayStats(s),f=s>t?0:st.n/st.t;
return'<button class="wd'+(s===t?' today':'')+'" data-day="'+s+'" aria-current="'+(s===view)+'" aria-label="'+DN[parse(s).getDay()]+' '+nice(s)+'">'+DN[parse(s).getDay()].slice(0,2)+'<b>'+parse(s).getDate()+'</b><span class="mini"><i style="width:'+Math.round(100*f)+'%"></i></span></button>'}).join('')}

function menuToday(){const m=monday(view),i=(parse(view).getDay()+6)%7,w=(cfg.menu||{})[m],rs=w?w.d[i]:[];
const li=KSLOT.map((n,sl)=>REC[rs[sl]]?'<li><span>'+n+'</span>'+esc(REC[rs[sl]].n)+'</li>':'').join('');
return li?'<ul class="mlist">'+li+'</ul><button class="link" data-go="cocina">Cambiar en la cocina</button>':'<p class="empty">Aún no eliges el menú de este día.</p><button class="link" data-go="cocina">Elegir en la cocina</button>'}

function trainCard(d,q,fut){const tr=W[parse(view).getDay()],w=progWeek(view),[r,rir]=plan(w),L='ABCD';
const st=lvSteps(view),done=new Set(d.done||[]),nd=st.filter((x,i)=>done.has(i)).length,live=lvLoad();
let h='<div class="card"><span class="tag">Entrenamiento · semana '+w+'</span><h3 class="big-t">'+tr.n+'</h3><div class="meta"><span>Vueltas <b>'+r.join('-')+'</b></span><span>Reserva <b>'+rir+' reps</b></span><span><b>'+st.length+'</b> series</span></div>';
h+='<div class="cprog">'+[0,1,2,3].map(c=>{const tot=2*r[c],dn=st.filter((x,i)=>x.c===c&&done.has(i)).length;return'<div><small>Circuito '+L[c]+'</small><b>'+dn+'/'+tot+'</b><div class="bar"><i style="width:'+(100*dn/tot)+'%"></i></div></div>'}).join('')+'</div>';
if(q.train)h+='<div class="row"><span class="done">'+IC.ok+(q.train==='full'?'Completo':'Versión corta')+'</span><button class="btn ghost sm" id="startLive"'+(fut?' disabled':'')+'>Abrir registro en vivo</button></div>';
else h+='<button class="btn full lvbig" id="startLive"'+(fut?' disabled':'')+'>'+(fut?'Disponible ese día':nd||(live&&live.s===view)?'Continuar entrenamiento · '+nd+'/'+st.length:'Empezar entrenamiento')+'</button>';
h+='<details class="man"><summary>Marcar o anotar a mano</summary><div class="seg" style="margin:6px 0 8px"><button data-train="full" aria-pressed="'+(q.train==='full')+'"'+(fut?' disabled':'')+'>Completo</button><button data-train="short" aria-pressed="'+(q.train==='short')+'"'+(fut?' disabled':'')+'>Corto, A y B</button></div>';
tr.ex.forEach((e,i)=>{const alt=!!d.alt[e[0]],key=alt?e[0]+'~alt':e[0],l=d.lifts[key]||{},pb=prevBest(key,view);
h+='<div class="ex"><span class="c">'+L[i>>1]+(i%2+1)+'</span><div><b>'+(alt?e[2]:e[1])+(l.pr?'<span class="prtag">Récord</span>':'')+'</b><small>'+e[3]+' reps'+(pb?' · a superar '+fmt(pb.kg)+' kg × '+(Number(pb.reps)||'?'):'')+'</small><button class="alt" data-alt="'+e[0]+'">'+(alt?'Volver al principal':'Usar alternativa')+'</button></div>'+
'<input class="inp" data-ex="'+key+'" data-f="kg" inputmode="decimal" placeholder="kg" aria-label="Kilos" value="'+(l.kg>0?Number(l.kg):'')+'"'+(fut?' disabled':'')+'>'+
'<input class="inp" data-ex="'+key+'" data-f="reps" inputmode="numeric" placeholder="reps" aria-label="Repeticiones" value="'+(l.reps>0?Number(l.reps):'')+'"'+(fut?' disabled':'')+'></div>'});
return h+'</details></div>'}

function renderToday(){const d=get(view),q=d.q,dow=parse(view).getDay(),fut=view>today(),st=dayStats(view);
const nm=view===today()?'Hoy':view===addD(today(),-1)?'Ayer':view===addD(today(),1)?'Mañana':DN[dow];
let h='<div class="dnav"><button class="ib" id="prev" aria-label="Día anterior">'+IC.l+'</button><div class="t"><h2>'+nm+'</h2><p>'+DN[dow].toLowerCase()+' '+nice(view)+' · semana '+progWeek(view)+' del plan</p></div>'+(view!==today()?'<button class="btn ghost sm" id="goToday">Hoy</button>':'')+'<button class="ib" id="next" aria-label="Día siguiente">'+IC.r+'</button></div><div class="wk" id="wk"></div>';
if(W[dow])h+=trainCard(d,q,fut);
else h+='<div class="card"><span class="tag">Descanso</span><h3>'+(dow===4?'Día de cocina':dow===0?'Día de compras y revisión':'Recupera')+'</h3>'+
(dow===4?check('prep','Cocinar la segunda tanda',q.prep,fut,'Comidas de jueves a domingo'):'')+
(dow===0?check('shop','Compras y primera tanda',q.shop,fut,'Comidas de lunes a miércoles')+check('review','Revisión semanal',q.review,fut,'Peso promedio y cintura')+'<div class="wrow"><label for="waistIn">Cintura<small>A la altura del ombligo, en cm</small></label><input class="inp" id="waistIn" inputmode="decimal" placeholder="cm" value="'+(d.waist>0?Number(d.waist):'')+'"'+(fut?' disabled':'')+'></div>':'')+
(dow!==4&&dow!==0?'<p class="sub">Los músculos crecen mientras descansas.</p>':'')+'</div>';
h+='<div class="card"><div class="chead"><h3>Misiones del día</h3><span class="count">'+(fut?'—':st.n+' de '+st.t)+'</span></div>'+
'<div class="lbl" style="margin-top:12px">Proteína en cada comida</div><div class="meals">'+['Desayuno','Almuerzo','Merienda','Cena'].map((p,i)=>'<button class="meal" data-p="'+i+'" aria-pressed="'+!!q.prot[i]+'"'+(fut?' disabled':'')+'><i></i>'+p+'</button>').join('')+'</div>'+
MIS.map(([k,t,s])=>check(k,t,q[k],fut,s)).join('')+
'<div class="wrow"><label for="wIn">Peso en ayunas<small>El promedio semanal es el que cuenta</small></label><input class="inp" id="wIn" inputmode="decimal" placeholder="kg" value="'+(d.w>0?Number(d.w):'')+'"'+(fut?' disabled':'')+'></div></div>';
h+='<div class="card"><span class="lbl">Menú del día</span>'+menuToday()+'</div>';
$('v-hoy').innerHTML=h;renderWeek()}

function keepOpen(fn){const op=document.querySelector('details.man'),was=op&&op.open;fn();if(was){const n=document.querySelector('details.man');if(n)n.open=true}}
$('v-hoy').addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t||t.disabled)return;const d=get(view);
if(t.id==='prev'){view=addD(view,-1);return renderToday()}if(t.id==='next'){view=addD(view,1);return renderToday()}
if(t.id==='goToday'){view=today();return renderToday()}if(t.dataset.day){view=t.dataset.day;return renderToday()}
if(t.id==='startLive')return openLive(view);
if(t.dataset.q){d.q[t.dataset.q]=!d.q[t.dataset.q];buzz(10)}
else if(t.dataset.p){const i=Number(t.dataset.p);d.q.prot[i]=!d.q.prot[i];buzz(10)}
else if(t.dataset.train){const v=t.dataset.train;d.q.train=d.q.train===v?null:v}
else if(t.dataset.alt)d.alt[t.dataset.alt]=!d.alt[t.dataset.alt];
else return;
saveDay(view);keepOpen(renderToday)});
$('v-hoy').addEventListener('change',ev=>{const t=ev.target,d=get(view);if(t.tagName!=='INPUT')return;const v=num(t.value);
if(t.id==='wIn'){if(v>0)d.w=v;else delete d.w}
else if(t.id==='waistIn'){if(v>0)d.waist=v;else delete d.waist}
else if(t.dataset.ex){const key=t.dataset.ex,f=t.dataset.f,l=d.lifts[key]||(d.lifts[key]={}),was=l.pr;
if(v>0)l[f]=v;else delete l[f];const pb=prevBest(key,view);l.pr=!!(l.kg>0&&pb&&l.kg>pb.kg);
if(!(l.kg>0)&&!(l.reps>0))delete d.lifts[key];if(l.pr&&!was&&f==='kg')toast('Nuevo récord en '+EXN[key].toLowerCase(),'gold')}
else return;saveDay(view);renderWeek();const c=document.querySelector('.count');if(c){const st=dayStats(view);c.textContent=st.n+' de '+st.t}});
