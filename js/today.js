// Pestaña Hoy: navegación por días, entrenamiento, lista de misiones y menú del día.
const MIS=[['plan','Comer según el plan'],['steps','Caminar 8.000 pasos'],['sleep','Dormir 7 horas o más']];

// Cuántas casillas tiene el día y cuántas están marcadas.
function dayStats(s){const d=days[s]||{},q=d.q||{},dow=parse(s).getDay();let t=8,n=protN(d)+(q.plan?1:0)+(q.steps?1:0)+(q.sleep?1:0)+(d.w>0?1:0);
if(W[dow]){t++;if(q.train)n++}if(dow===4){t++;if(q.prep)n++}if(dow===0){t+=2;n+=(q.shop?1:0)+(q.review?1:0)}return{n,t}}

const check=(k,t,on,dis,sub)=>'<button class="mrow" data-q="'+k+'" aria-pressed="'+!!on+'"'+(dis?' disabled':'')+'><span class="chk">'+IC.ok+'</span><span class="mt">'+t+(sub?'<small>'+sub+'</small>':'')+'</span></button>';

function renderWeek(){const m=monday(view),t=today();$('wk').innerHTML=[0,1,2,3,4,5,6].map(i=>{const s=addD(m,i),st=dayStats(s),f=s>t?0:st.n/st.t;
return'<button class="wd" data-day="'+s+'" aria-current="'+(s===view)+'" aria-label="'+DN[parse(s).getDay()]+' '+nice(s)+'">'+(s===t?'Hoy':DN[parse(s).getDay()].slice(0,3))+'<b>'+parse(s).getDate()+'</b><span class="mini"><i style="width:'+Math.round(100*f)+'%"></i></span></button>'}).join('')}

// Tarjeta con el menú del día y el acceso a Cocina para cambiarlo.
function menuToday(){const m=monday(view),i=(parse(view).getDay()+6)%7,w=(cfg.menu||{})[m],rs=w?w.d[i]:[];
const li=KSLOT.map((n,sl)=>REC[rs[sl]]?'<li><span>'+n+'</span>'+esc(REC[rs[sl]].n)+'</li>':'').join('');
return'<div class="card"><div class="chead"><h3>Menú del día</h3><button class="link" data-go="cocina">'+(li?'Cambiar':'Elegir')+IC.r+'</button></div>'+(li?'<ul class="mlist">'+li+'</ul>':'<p class="sub">Sin elegir</p>')+'</div>'}

function trainCard(d,q,fut){const tr=W[parse(view).getDay()],w=progWeek(view),[r,rir]=plan(w),L='ABCD';
const st=lvSteps(view),done=new Set(d.done||[]),nd=st.filter((x,i)=>done.has(i)).length,live=lvLoad();
let h='<div class="card train"><h3>'+tr.n+'</h3><p class="sub">'+(w===9?'Descarga · vueltas ':'Vueltas ')+r.join('-')+' · reserva '+rir.split(',')[0]+' reps</p>';
h+='<div class="cprog">'+[0,1,2,3].map(c=>{const tot=2*r[c],dn=st.filter((x,i)=>x.c===c&&done.has(i)).length;return'<div><small>Circuito '+L[c]+'</small><b>'+dn+'/'+tot+'</b><div class="bar"><i style="width:'+(100*dn/tot)+'%"></i></div></div>'}).join('')+'</div>';
if(q.train)h+='<div class="row"><span class="done">'+IC.ok+(q.train==='full'?'Completo':'Versión corta')+'</span><button class="btn ghost sm" id="startLive"'+(fut?' disabled':'')+'>Ver registro</button></div>';
else h+='<button class="btn full lvbig" id="startLive"'+(fut?' disabled':'')+'>'+(fut?'Disponible ese día':nd||(live&&live.s===view)?'Continuar entrenamiento · '+nd+'/'+st.length:'Empezar entrenamiento')+'</button>';
h+='<details class="man"><summary>Anotar a mano</summary><div class="seg"><button data-train="full" aria-pressed="'+(q.train==='full')+'"'+(fut?' disabled':'')+'>Completo</button><button data-train="short" aria-pressed="'+(q.train==='short')+'"'+(fut?' disabled':'')+'>Corto, A y B</button></div>';
tr.ex.forEach((e,i)=>{const alt=!!d.alt[e[0]],key=alt?e[0]+'~alt':e[0],l=d.lifts[key]||{},pb=prevBest(key,view);
h+='<div class="ex"><span class="c">'+L[i>>1]+(i%2+1)+'</span><button class="exn" data-ficha="'+key+'"><b>'+exName(alt?e[2]:e[1])+(l.pr?'<span class="prtag">Récord</span>':'')+'</b><small>'+e[3]+' reps'+(pb?' · mejor '+fmt(pb.kg)+' kg × '+(Number(pb.reps)||'?'):'')+'</small></button><button class="alt" data-alt="'+e[0]+'">'+(alt?'Volver al principal':'Usar alternativa')+'</button>'+
'<input class="inp" data-ex="'+key+'" data-f="kg" inputmode="decimal" placeholder="kg" aria-label="Kilos" value="'+(l.kg>0?dec(l.kg):'')+'"'+(fut?' disabled':'')+'>'+
'<input class="inp" data-ex="'+key+'" data-f="reps" inputmode="numeric" placeholder="reps" aria-label="Repeticiones" value="'+(l.reps>0?Number(l.reps):'')+'"'+(fut?' disabled':'')+'></div>'});
return h+'</details></div>'}

// dir: 1 si el día nuevo entra desde la derecha, -1 si entra desde la izquierda.
function renderToday(dir){const d=get(view),q=d.q,dow=parse(view).getDay(),fut=view>today(),st=dayStats(view);
const nm=view===today()?'Hoy':view===addD(today(),-1)?'Ayer':view===addD(today(),1)?'Mañana':DN[dow];
let h='<div id="dayHead"><div class="dnav"><div class="t"><h2>'+nm+'</h2><p>'+(nm===DN[dow]?'':DN[dow].slice(0,3).toLowerCase()+' ')+nice(view)+' · semana '+progWeek(view)+'</p></div>'+(view!==today()?'<button class="btn ghost sm" id="goToday">Hoy</button>':'')+'<button class="ib" id="prev" aria-label="Día anterior">'+IC.l+'</button><button class="ib" id="next" aria-label="Día siguiente">'+IC.r+'</button></div><div class="wk" id="wk"></div></div><div id="hoyBody"'+(dir?' class="'+(dir>0?'in-r':'in-l')+'"':'')+'>';
if(W[dow])h+=trainCard(d,q,fut);
else h+='<div class="card"><h3>'+(dow===4?'Día de cocina':dow===0?'Día de compras y revisión':'Descanso')+'</h3>'+
(dow===4?check('prep','Cocinar la segunda tanda',q.prep,fut,'Comidas de jueves a domingo'):'')+
(dow===0?check('shop','Compras y primera tanda',q.shop,fut,'Comidas de lunes a miércoles')+check('review','Revisión semanal',q.review,fut,'Peso promedio y cintura')+'<div class="wrow"><label for="waistIn">Cintura<small>A la altura del ombligo</small></label><input class="inp" id="waistIn" inputmode="decimal" placeholder="cm" value="'+(d.waist>0?dec(d.waist):'')+'"'+(fut?' disabled':'')+'></div>':'')+'</div>';
h+='<div class="card"><div class="chead"><h3>Misiones del día</h3><span class="count">'+(fut?'':st.n+' de '+st.t)+'</span></div>'+
'<p class="sub">Proteína en cada comida</p><div class="meals">'+['Desayuno','Almuerzo','Merienda','Cena'].map((p,i)=>'<button class="meal" data-p="'+i+'" aria-pressed="'+!!q.prot[i]+'"'+(fut?' disabled':'')+'><span class="chk">'+IC.ok+'</span>'+p+'</button>').join('')+'</div>'+
MIS.map(([k,t])=>check(k,t,q[k],fut)).join('')+
'<div class="wrow"><label for="wIn">Peso en ayunas</label><input class="inp" id="wIn" inputmode="decimal" placeholder="kg" value="'+(d.w>0?dec(d.w):'')+'"'+(fut?' disabled':'')+'></div></div>';
h+=menuToday()+'</div>';
$('v-hoy').innerHTML=h;renderWeek()}

function keepOpen(fn){const op=document.querySelector('details.man'),was=op&&op.open;fn();if(was){const n=document.querySelector('details.man');if(n)n.open=true}}
// Cambia de día. Antes cierra el campo abierto, para que lo escrito se guarde en su día.
function go(s){const a=document.activeElement;if(a&&a.tagName==='INPUT')a.blur();const dir=Math.sign(diff(view,s));view=s;renderToday(dir)}
function renderCount(){renderWeek();const c=document.querySelector('#v-hoy .count');if(c&&view<=today()){const st=dayStats(view);c.textContent=st.n+' de '+st.t}}
// Marca una misión sin volver a dibujar la pantalla, para que se vea el cambio de la casilla.
function setQ(row,on){get(view).q[row.dataset.q]=on;row.setAttribute('aria-pressed',on);buzz(10);saveDay(view);renderCount()}

// Gestos: deslizar una misión a la derecha la completa; deslizar el encabezado cambia de día.
// El gesto empieza solo si el movimiento es claramente horizontal; si es vertical, la página se desplaza.
const SW_ROW=56,SW_DAY=56;
let sw=null,noTap=false;
const swReset=s=>{if(s.row)s.row.classList.remove('drag','ready');$('v-hoy').classList.remove('dragday');(s.row||$('v-hoy')).style.removeProperty('--dx')};
$('v-hoy').addEventListener('pointerdown',ev=>{if(!ev.isPrimary||ev.button)return;noTap=false;
const row=ev.target.closest('.mrow');if(row?!row.disabled:ev.target.closest('#dayHead'))sw={row,id:ev.pointerId,x:ev.clientX,y:ev.clientY,dx:0,on:false}});
$('v-hoy').addEventListener('pointermove',ev=>{const s=sw;if(!s||ev.pointerId!==s.id)return;const dx=ev.clientX-s.x,dy=ev.clientY-s.y;
if(!s.on){if(Math.abs(dy)>10&&Math.abs(dy)>=Math.abs(dx)){sw=null;return}
if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.3)return;
s.on=noTap=true;s.x+=Math.sign(dx)*10;try{$('v-hoy').setPointerCapture(s.id)}catch(e){}
if(!s.row)$('v-hoy').classList.add('dragday');else if(s.row.getAttribute('aria-pressed')!=='true')s.row.classList.add('drag')}
s.dx=ev.clientX-s.x;
if(!s.row)$('v-hoy').style.setProperty('--dx',Math.max(-28,Math.min(28,s.dx*.3))+'px');
else if(s.row.classList.contains('drag')){const x=Math.max(0,Math.min(72,s.dx)),ready=x>=SW_ROW;if(ready&&!s.row.classList.contains('ready'))buzz(8);
s.row.classList.toggle('ready',ready);s.row.style.setProperty('--dx',x+'px')}});
$('v-hoy').addEventListener('pointerup',ev=>{const s=sw;if(!s||ev.pointerId!==s.id)return;sw=null;if(!s.on)return;setTimeout(()=>{noTap=false},400);
const done=s.row&&s.row.classList.contains('ready');swReset(s);
if(done)setQ(s.row,true);else if(!s.row&&Math.abs(s.dx)>=SW_DAY){buzz(8);go(addD(view,s.dx<0?1:-1))}});
$('v-hoy').addEventListener('pointercancel',ev=>{const s=sw;if(!s||ev.pointerId!==s.id)return;sw=null;noTap=false;swReset(s)});
// Un gesto no debe activar también el botón que quedó debajo del dedo.
$('v-hoy').addEventListener('click',ev=>{if(noTap&&ev.detail){noTap=false;ev.preventDefault();ev.stopImmediatePropagation()}},true);

$('v-hoy').addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t||t.disabled)return;const d=get(view);
if(t.id==='prev')return go(addD(view,-1));if(t.id==='next')return go(addD(view,1));
if(t.id==='goToday')return go(today());if(t.dataset.day)return go(t.dataset.day);
if(t.id==='startLive')return openLive(view);
if(t.dataset.q)return setQ(t,!d.q[t.dataset.q]);
if(t.dataset.p){const i=Number(t.dataset.p);d.q.prot[i]=!d.q.prot[i];t.setAttribute('aria-pressed',d.q.prot[i]);buzz(10);saveDay(view);return renderCount()}
if(t.dataset.train){const v=t.dataset.train;d.q.train=d.q.train===v?null:v}
else if(t.dataset.alt)d.alt[t.dataset.alt]=!d.alt[t.dataset.alt];
else return;
saveDay(view);keepOpen(renderToday)});
$('v-hoy').addEventListener('change',ev=>{const t=ev.target,d=get(view);if(t.tagName!=='INPUT')return;const v=num(t.value);
if(t.id==='wIn'){if(v>0)d.w=v;else delete d.w}
else if(t.id==='waistIn'){if(v>0)d.waist=v;else delete d.waist}
else if(t.dataset.ex){const key=t.dataset.ex,f=t.dataset.f,l=d.lifts[key]||(d.lifts[key]={}),was=l.pr;
if(v>0)l[f]=v;else delete l[f];const pb=prevBest(key,view);l.pr=!!(l.kg>0&&pb&&l.kg>pb.kg);
if(!(l.kg>0)&&!(l.reps>0))delete d.lifts[key];if(l.pr&&!was&&f==='kg')toast('Nuevo récord en '+EXN[key].toLowerCase(),'gold')}
else return;saveDay(view);renderCount()});
