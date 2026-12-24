// Pestaña Hoy: planificador del día. Arriba lo que toca ahora; debajo el día por horas y los hábitos.
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const toMin=h=>Number(h.slice(0,2))*60+Number(h.slice(3));
const hTxt=h=>h.replace(/^0/,'');
const recOf=(s,sl)=>{const w=(cfg.menu||{})[monday(s)];return w&&REC[w.d[(parse(s).getDay()+6)%7][sl]]||null};

// Lo que tiene hora en el día, en orden. k: 'm0'…'m3' comidas, 'm4' snack (sin hora), 'train', 'prep', 'shop' o 'next' (dejar listo el día siguiente).
// on: cumplido; x: comió otra cosa.
function dayItems(s){const d=days[s]||{},q=d.q||{},dow=parse(s).getDay(),pr=q.prot||[],o=d.otro||[];
const a=[0,1,2,3].map(i=>{const r=recOf(s,i);return{k:'m'+i,h:mealH(i),n:KSLOT[i],r,t:r?r.n:KSLOT[i],sub:r?KSLOT[i]:'Sin elegir',on:!!pr[i],x:!pr[i]&&!!o[i]}});
if(isTrain(s))a.push({k:'train',h:gymH(),n:'Entrenamiento',t:W[dow].n,sub:'Entrenamiento',on:!!q.train});
if(dow===4)a.push({k:'prep',h:gymH(),n:'Cocina',t:'Cocinar la segunda tanda',sub:'Comidas de jueves a domingo',on:!!q.prep});
if(dow===0)a.push({k:'shop',h:gymH(),n:'Cocina',t:'Compras y primera tanda',sub:'Comidas de lunes a miércoles',on:!!q.shop});
a.push({k:'next',h:nextH(),n:s===today()?'Para mañana':'Día siguiente',t:'Dejar listo el '+DN[(dow+1)%7].toLowerCase(),sub:s===today()?'Para mañana':'Día siguiente',on:!!q.next});
a.sort((x,y)=>x.h.localeCompare(y.h));
const sn=recOf(s,4);if(sn)a.push({k:'m4',h:'',n:'Snack',r:sn,t:sn.n,sub:'Snack',on:!!q.snack});
return a}
const HAB=[['sleep','Dormir 7 horas o más'],['steps','Caminar 8.000 pasos']];
const planN=s=>{const a=dayItems(s).filter(x=>x.h);return{n:a.filter(x=>x.on).length,t:a.length}};
const habN=s=>{const d=days[s]||{},q=d.q||{},a=[q.sleep,q.steps,d.w>0];if(parse(s).getDay()===0)a.push(q.review);return{n:a.filter(Boolean).length,t:a.length}};
function dayStats(s){const a=planN(s),b=habN(s);return{n:a.n+b.n,t:a.t+b.t}}

// Tareas para dejar listo el día siguiente a s: [clave, qué hacer, detalle]. Salen del menú y de lo que toque ese día.
// Si la segunda tanda se cocina ese mismo día más tarde, lo que se come antes hay que cocinarlo la noche anterior.
function nextTasks(s){const n=addD(s,1),dow=parse(n).getDay(),a=[],raw=i=>dow===4&&mealH(i)<gymH();
[0,1,2].forEach(i=>{const r=recOf(n,i);if(!r)return;const k='m'+i+':'+r.id;
if(i===1)a.push([k,raw(1)?'Cocina el almuerzo':'Sirve el almuerzo en un envase',r.it.map(ingTxt).join(', ')]);
else a.push([k,r.id==='d4'&&raw(0)?'Forma las arepas y cocina el pollo':NIGHT[r.id],KSLOT[i]+' · '+r.n])});
if(dow===4)a.push(['thaw','Pasa a la nevera lo congelado','Para cocinar la segunda tanda']);
if(dow===0)a.push(['home','Mira qué tienes en casa','Para no comprarlo de nuevo']);
if(isTrain(n))a.push(['bag','Deja lista la ropa de entrenar',W[dow].n+' · '+hTxt(gymH())]);
return a}

// Lo que toca: lo último que ya empezó (o empieza en media hora); si está resuelto, lo siguiente pendiente.
function current(){const a=dayItems(today()).filter(x=>x.h),lv=lvLoad(),m=nowMin()+30;
if(lv&&lv.s===today()&&lv.ph!=='sum'){const t=a.find(x=>x.k==='train'&&!x.on);if(t)return t}
// Dejar listo el día siguiente no se adelanta, para no tapar la cena; y la cena sin marcar vuelve al final.
let i=-1;a.forEach((x,n)=>{if(toMin(x.h)<=(x.k==='next'?m-30:m))i=n});
const p=x=>!x.on&&!x.x;return a.slice(Math.max(0,i)).find(p)||a.find(x=>x.k==='m3'&&p(x))||null}

const check=(k,t,on,dis,sub)=>'<button class="mrow" data-q="'+k+'" aria-pressed="'+!!on+'"'+(dis?' disabled':'')+'><span class="chk">'+IC.ok+'</span><span class="mt">'+t+(sub?'<small>'+sub+'</small>':'')+'</span></button>';

function renderWeek(){const m=monday(view),t=today();$('wk').innerHTML=[0,1,2,3,4,5,6].map(i=>{const s=addD(m,i),st=dayStats(s),f=s>t?0:st.n/st.t;
return'<button class="wd" data-day="'+s+'" aria-current="'+(s===view)+'" aria-label="'+DN[parse(s).getDay()]+' '+nice(s)+'">'+(s===t?'Hoy':DN[parse(s).getDay()].slice(0,3))+'<b>'+parse(s).getDate()+'</b><span class="mini"><i style="width:'+Math.round(100*f)+'%"></i></span></button>'}).join('')}

// sel: fila elegida a mano para verla arriba; pick: opciones de comida abiertas.
let sel=null,pick=false;
const nowItem=()=>{const it=sel&&dayItems(view).find(x=>x.k===sel);return it||(view===today()?current():null)};
function nowCard(){const it=nowItem(),fut=view>today(),d=get(view);
if(!it){if(view!==today())return'';const r=recOf(addD(view,1),0);return'<div class="card train"><h3>Por hoy, listo</h3><p class="sub">Mañana, '+hTxt(mealH(0))+' · '+(r?esc(r.n):'desayuno sin elegir')+'</p></div>'}
const late=view===today()&&it.h&&!it.on&&!it.x&&it===nowItemAuto(it)?(toMin(it.h)<=nowMin()+30?'Ahora · ':'Sigue · '):'';
const when='<p class="sub when">'+late+(it.h?hTxt(it.h)+' · ':'')+it.n+'</p>';
if(it.k==='train')return trainCard(d,d.q,fut,when);
const undo='<div class="row"><span class="done'+(it.x?' alt':'')+'">'+IC.ok+(it.x?'Comiste otra cosa':'Hecho')+'</span><button class="btn ghost sm" data-undo="'+it.k+'">Deshacer</button></div>';
const ok='<button class="btn full lvbig" data-mark="'+it.k+'"'+(fut?' disabled':'')+'>'+(fut?'Disponible ese día':'Hecho')+'</button>';
let h='<div class="card train">'+when+'<h3>'+esc(it.t)+'</h3>';
if(it.k==='prep'||it.k==='shop')return h+'<p class="sub">'+it.sub+'</p><div class="acts">'+(it.on?undo:ok)+'<button class="btn ghost full" data-klist="'+it.k+'">'+(it.k==='prep'?'Ver qué cocinar':'Ver la lista del súper')+'</button></div></div>';
if(it.k==='next'){const n=addD(view,1),m=monday(n),see='<button class="btn ghost full" data-day="'+n+'">Ver '+(view===today()?'mañana':'ese día')+'</button>';
if(it.on)return h+'<div class="acts">'+undo+see+'</div></div>';
if(!dayFull(m,(parse(n).getDay()+6)%7))return h+'<p class="sub">Primero elige qué vas a comer.</p><div class="acts"><button class="btn full lvbig" data-fill="'+m+'">Armar el menú de la semana</button>'+see+'</div></div>';
return h+'<div class="tasks">'+nextTasks(view).map(([k,t,sub])=>'<button class="mrow" data-lk="'+k+'" aria-pressed="'+!!(d.listo||{})[k]+'"'+(fut?' disabled':'')+'><span class="chk">'+IC.ok+'</span><span class="mt">'+t+'<small>'+esc(sub)+'</small></span></button>').join('')+'</div><div class="acts">'+ok.replace('>Hecho<','>Listo<')+see+'</div></div>'}
const sl=Number(it.k[1]);
if(pick)return h+'<div class="opts">'+RC[sl].map(([id])=>{const r=REC[id];return'<button class="opt" data-opt="'+id+'" aria-pressed="'+(it.r===r)+'"><span>'+esc(r.n)+'<small>'+r0(r.m.k)+' kcal · '+r0(r.m.p)+' g de proteína</small></span>'+(it.r===r?IC.ok:'')+'</button>'}).join('')+'</div><button class="btn ghost full" data-pick="0">Volver</button></div>';
if(!it.r)return h+'<p class="sub">Todavía no eliges qué comer.</p><div class="acts">'+(weekFull(monday(view))?'<button class="btn full lvbig" data-pick="1">Elegir</button>':'<button class="btn full lvbig" id="fillWk">Armar el menú de la semana</button><button class="btn ghost full" data-pick="1">Elegir solo esta comida</button>')+(it.on||it.x?undo:'')+'</div></div>';
return h+'<p class="sub">'+r0(it.r.m.k)+' kcal · '+r0(it.r.m.p)+' g de proteína</p><ul class="ings">'+it.r.it.map(x=>'<li>'+ingTxt(x)+'</li>').join('')+'</ul><div class="acts">'+(it.on||it.x?undo:ok+(fut||sl===4?'<button class="btn ghost full" data-pick="1">Cambiar</button>':'<div class="grid2"><button class="btn ghost" data-pick="1">Cambiar</button><button class="btn ghost" data-otro="'+it.k+'">Comí otra cosa</button></div>'))+'</div></div>'}
// El elemento es el que la app propone sola (no uno elegido a mano).
const nowItemAuto=it=>{const c=current();return c&&c.k===it.k?it:null};

// Fila del día: el texto la muestra arriba; la casilla (o deslizar) la marca.
const rowHtml=(it,fut,cur)=>'<div class="mrow tl'+(it.on?' on':it.x?' x':'')+(cur===it.k?' cur':'')+'" data-k="'+it.k+'"'+(fut?' data-fut="1"':'')+'><button class="tlb" data-sel="'+it.k+'"><span class="tlh num">'+(it.h?hTxt(it.h):'Libre')+'</span><span class="mt">'+esc(it.t)+'<small>'+(it.x?it.n+' · otra cosa':it.sub)+'</small></span></button><button class="tlc" data-tg="'+it.k+'" aria-pressed="'+it.on+'" aria-label="Marcar '+esc(it.t)+'"'+(fut?' disabled':'')+'><span class="chk">'+IC.ok+'</span></button></div>';

function trainCard(d,q,fut,when){const tr=W[parse(view).getDay()],w=progWeek(view),[r,rir]=plan(w),L='ABCD';
const st=lvSteps(view),done=new Set(d.done||[]),nd=st.filter((x,i)=>done.has(i)).length,live=lvLoad();
let h='<div class="card train">'+when+'<h3>'+tr.n+'</h3><p class="sub">'+(w===9?'Descarga · vueltas ':'Vueltas ')+r.join('-')+' · reserva '+rir.split(',')[0]+' reps</p>';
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
function renderToday(dir){const d=get(view),q=d.q,dow=parse(view).getDay(),fut=view>today(),left=diff(view,startDate()),cur=nowItem();
const nm=view===today()?'Hoy':view===addD(today(),-1)?'Ayer':view===addD(today(),1)?'Mañana':DN[dow];
let h='<div id="dayHead"><div class="dnav"><div class="t"><h2>'+nm+'</h2><p>'+(nm===DN[dow]?'':DN[dow].slice(0,3).toLowerCase()+' ')+nice(view)+' · '+(left>0?(left===1?'falta 1 día':'faltan '+left+' días'):'semana '+progWeek(view))+'</p></div>'+(view!==today()?'<button class="btn ghost sm" id="goToday">Hoy</button>':'')+'<button class="ib" id="prev" aria-label="Día anterior">'+IC.l+'</button><button class="ib" id="next" aria-label="Día siguiente">'+IC.r+'</button></div><div class="wk" id="wk"></div></div><div id="hoyBody"'+(dir?' class="'+(dir>0?'in-r':'in-l')+'"':'')+'>';
h+='<div id="now">'+nowCard()+'</div>'+
'<div class="card"><div class="chead"><h3>Tu día</h3><span class="count" id="cDay"></span></div>'+dayItems(view).map(it=>rowHtml(it,fut,cur&&cur.k)).join('')+'</div>'+
'<div class="card"><div class="chead"><h3>Hábitos</h3><span class="count" id="cHab"></span></div>'+HAB.map(([k,t])=>check(k,t,q[k],fut)).join('')+
(dow===0?check('review','Revisión semanal',q.review,fut,'Peso promedio y cintura'):'')+
'<div class="wrow"><label for="wIn">Peso en ayunas</label><input class="inp" id="wIn" inputmode="decimal" placeholder="kg" value="'+(d.w>0?dec(d.w):'')+'"'+(fut?' disabled':'')+'></div>'+
(dow===0?'<div class="wrow"><label for="waistIn">Cintura<small>A la altura del ombligo</small></label><input class="inp" id="waistIn" inputmode="decimal" placeholder="cm" value="'+(d.waist>0?dec(d.waist):'')+'"'+(fut?' disabled':'')+'></div>':'')+'</div></div>';
$('v-hoy').innerHTML=h;shown=today();shownK=cur&&cur.k;renderCount()}

function keepOpen(fn){const op=document.querySelector('details.man'),was=op&&op.open;fn();if(was){const n=document.querySelector('details.man');if(n)n.open=true}}
// Cambia de día. Antes cierra el campo abierto, para que lo escrito se guarde en su día.
function go(s){const a=document.activeElement;if(a&&a.tagName==='INPUT')a.blur();const dir=Math.sign(diff(view,s));view=s;sel=null;pick=false;renderToday(dir)}
function renderCount(){renderWeek();[['cDay',planN],['cHab',habN]].forEach(([id,f])=>{const st=f(view);if($(id))$(id).textContent=view>today()?'':st.n+' de '+st.t})}
// Cambia solo la tarjeta de arriba y la fila resaltada, para que se vea el cambio.
function renderNow(){const op=document.querySelector('details.man'),was=op&&op.open,it=nowItem();$('now').innerHTML=nowCard();if(was&&$('now').querySelector('details.man'))$('now').querySelector('details.man').open=true;
if((it&&it.k)!==shownK){shownK=it&&it.k;$('now').classList.remove('in');void $('now').offsetWidth;$('now').classList.add('in')}
document.querySelectorAll('.tl').forEach(r=>r.classList.toggle('cur',!!it&&r.dataset.k===it.k))}
// st: 'on' cumplido, 'x' comió otra cosa, '' sin marcar. Después pasa a lo siguiente.
function setItem(k,st){const d=get(view),q=d.q,on=st==='on',i=Number(k[1]);
if(k==='m4')q.snack=on;else if(/^m[0-3]$/.test(k)){q.prot[i]=on;d.otro=d.otro||[false,false,false,false];d.otro[i]=st==='x'}
else if(k==='train')q.train=on?q.train||'full':null;else q[k]=on;
saveDay(view);buzz(10);sel=null;pick=false;
const row=document.querySelector('.tl[data-k="'+k+'"]'),it=dayItems(view).find(x=>x.k===k);
if(row&&it){row.classList.toggle('on',it.on);row.classList.toggle('x',!!it.x);row.querySelector('.tlc').setAttribute('aria-pressed',it.on);row.querySelector('small').textContent=it.x?it.n+' · otra cosa':it.sub}
renderNow();renderCount()}
// Al volver a la app, o con el paso de las horas, muestra lo que toca sin interrumpir lo que se esté haciendo.
let shown=today(),shownK=null;
function freshen(back){if(!$('live').hidden||!$('sheet').hidden||TAB!=='hoy')return;const a=document.activeElement;if(a&&a.tagName==='INPUT')return;
if(shown!==today()){const was=view===shown;shown=today();if(was){sel=null;pick=false;view=shown}return renderToday()}
if(back){const op=document.querySelector('details.man');if(!(op&&op.open)&&!pick)sel=null}
if(view===today()&&!sel&&!pick)renderNow()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')freshen(true)});
setInterval(()=>{if(document.visibilityState==='visible')freshen()},60000);
// Marca una tarea de la noche; con la última, el día siguiente queda listo.
function setTask(row,on){const s=view,d=get(s);d.listo=d.listo||{};if(on)d.listo[row.dataset.lk]=true;else delete d.listo[row.dataset.lk];
row.setAttribute('aria-pressed',on);buzz(10);saveDay(s);
if(on&&nextTasks(s).every(([k])=>d.listo[k]))setTimeout(()=>{if(view===s&&!d.q.next&&nextTasks(s).every(([k])=>d.listo[k]))setItem('next','on')},350)}
// Marca una misión sin volver a dibujar la pantalla, para que se vea el cambio de la casilla.
function setQ(row,on){get(view).q[row.dataset.q]=on;row.setAttribute('aria-pressed',on);buzz(10);saveDay(view);renderCount()}

// Gestos: deslizar una misión a la derecha la completa; deslizar el encabezado cambia de día.
// El gesto empieza solo si el movimiento es claramente horizontal; si es vertical, la página se desplaza.
const SW_ROW=56,SW_DAY=56;
let sw=null,noTap=false;
const swReset=s=>{if(s.row)s.row.classList.remove('drag','ready');$('v-hoy').classList.remove('dragday');(s.row||$('v-hoy')).style.removeProperty('--dx')};
$('v-hoy').addEventListener('pointerdown',ev=>{if(!ev.isPrimary||ev.button)return;noTap=false;
const row=ev.target.closest('.mrow');if(row?!row.disabled&&!row.dataset.fut:ev.target.closest('#dayHead'))sw={row,id:ev.pointerId,x:ev.clientX,y:ev.clientY,dx:0,on:false}});
$('v-hoy').addEventListener('pointermove',ev=>{const s=sw;if(!s||ev.pointerId!==s.id)return;const dx=ev.clientX-s.x,dy=ev.clientY-s.y;
if(!s.on){if(Math.abs(dy)>10&&Math.abs(dy)>=Math.abs(dx)){sw=null;return}
if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.3)return;
s.on=noTap=true;s.x+=Math.sign(dx)*10;try{$('v-hoy').setPointerCapture(s.id)}catch(e){}
if(!s.row)$('v-hoy').classList.add('dragday');else if(!s.row.matches('[aria-pressed=true],.on'))s.row.classList.add('drag')}
s.dx=ev.clientX-s.x;
if(!s.row)$('v-hoy').style.setProperty('--dx',Math.max(-28,Math.min(28,s.dx*.3))+'px');
else if(s.row.classList.contains('drag')){const x=Math.max(0,Math.min(72,s.dx)),ready=x>=SW_ROW;if(ready&&!s.row.classList.contains('ready'))buzz(8);
s.row.classList.toggle('ready',ready);s.row.style.setProperty('--dx',x+'px')}});
$('v-hoy').addEventListener('pointerup',ev=>{const s=sw;if(!s||ev.pointerId!==s.id)return;sw=null;if(!s.on)return;setTimeout(()=>{noTap=false},400);
const done=s.row&&s.row.classList.contains('ready');swReset(s);
if(done){if(s.row.dataset.k)setItem(s.row.dataset.k,'on');else if(s.row.dataset.lk)setTask(s.row,true);else setQ(s.row,true)}else if(!s.row&&Math.abs(s.dx)>=SW_DAY){buzz(8);go(addD(view,s.dx<0?1:-1))}});
$('v-hoy').addEventListener('pointercancel',ev=>{const s=sw;if(!s||ev.pointerId!==s.id)return;sw=null;noTap=false;swReset(s)});
// Un gesto no debe activar también el botón que quedó debajo del dedo.
$('v-hoy').addEventListener('click',ev=>{if(noTap&&ev.detail){noTap=false;ev.preventDefault();ev.stopImmediatePropagation()}},true);

$('v-hoy').addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t||t.disabled)return;const d=get(view);
if(t.id==='prev')return go(addD(view,-1));if(t.id==='next')return go(addD(view,1));
if(t.id==='goToday')return go(today());if(t.dataset.day)return go(t.dataset.day);
if(t.id==='startLive')return openLive(view);
if(t.dataset.q)return setQ(t,!d.q[t.dataset.q]);
if(t.dataset.lk)return setTask(t,t.getAttribute('aria-pressed')!=='true');
if(t.dataset.mark)return setItem(t.dataset.mark,'on');
if(t.dataset.otro)return setItem(t.dataset.otro,'x');
if(t.dataset.undo){const k=t.dataset.undo;setItem(k,'');sel=k;return renderNow()}
if(t.dataset.tg)return setItem(t.dataset.tg,t.getAttribute('aria-pressed')==='true'?'':'on');
if(t.dataset.sel){sel=t.dataset.sel;pick=false;renderNow();return scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
if(t.dataset.pick){const it=nowItem();pick=t.dataset.pick==='1';if(it)sel=it.k;return renderNow()}
if(t.dataset.opt){const it=nowItem(),w=mww(monday(view));w.d[(parse(view).getDay()+6)%7][Number(it.k[1])]=t.dataset.opt;saveMenu();pick=false;sel=it.k;renderToday();return renderKitchen()}
if(t.id==='fillWk'||t.dataset.fill){fillWeek(t.dataset.fill||monday(view));saveMenu();renderToday();renderKitchen();return toast('Menú de la semana listo')}
if(t.dataset.klist){const sh=t.dataset.klist==='shop';kW=sh?addD(view,1):monday(view);kD=sh?0:3;kScope=sh?'all':'b';kMode=sh?'buy':'cook';renderKitchen();tab('cocina');return $('kList').scrollIntoView()}
if(t.dataset.train||t.dataset.alt)sel='train';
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
