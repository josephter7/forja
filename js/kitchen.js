// Pestaña Cocina: menú semanal, macros por día, lista del súper y qué cocinar en cada tanda.
// El menú se guarda en cfg.menu[lunes] = {d: 7 días × 5 comidas (ids de RC), chk: casillas de la lista}.
let kW=monday(today()),kD=(parse(today()).getDay()+6)%7,kScope='all',kMode='buy',kClear=0;
const KSC={all:[0,1,2,3,4,5,6],a:[0,1,2],b:[3,4,5,6]};
const KSCN={all:'toda la semana',a:'lunes a miércoles',b:'jueves a domingo'};
const mwr=m=>(cfg.menu||{})[m];
function mww(m){cfg.menu=cfg.menu||{};if(!cfg.menu[m])cfg.menu[m]={d:[0,1,2,3,4,5,6].map(()=>['','','','','']),chk:{}};const w=cfg.menu[m];w.chk=w.chk||{};return w}
function saveMenu(){const lim=addD(monday(today()),-84);for(const m in cfg.menu||{})if(m<lim)delete cfg.menu[m];saveCfg()}
const dayRecs=(m,i)=>{const w=mwr(m);return w?w.d[i].map(id=>REC[id]).filter(Boolean):[]};
const dayFull=(m,i)=>{const w=mwr(m);return!!w&&w.d[i].slice(0,4).every(id=>REC[id])};
const weekFull=m=>[0,1,2,3,4,5,6].every(i=>dayFull(m,i));
function dayMac(m,i){const o={k:0,p:0,c:0,f:0};dayRecs(m,i).forEach(r=>{for(const k in o)o[k]+=r.m[k]});return o}
function kAgg(m,sc){const g={};KSC[sc].forEach(i=>dayRecs(m,i).forEach(r=>r.it.forEach(([id,q])=>{g[id]=(g[id]||0)+q})));return g}
function gramsTxt(G){const r=Math.ceil(G/50-1e-9)*50;return r<1000?r+' g':(r/1000).toLocaleString('es-VE',{maximumFractionDigits:2})+' kg'}
function buyList(m,sc){const eat=kAgg(m,sc),out={};
for(const id in eat){const x=FD[id],t=x.as||id,T=FD[t];const raw=x.as?eat[id]/x.u*T.u:eat[id]*(x.r||1);out[t]=(out[t]||0)+raw}
return Object.keys(out).map(id=>{const x=FD[id],G=out[id];let q,sub='';
if(x.u){const n=Math.ceil(G/x.u-1e-9);q=n+' '+(x.bu?(n===1?x.bu[0]:x.bu[1]):(n===1?x.un[0]:x.un[1])).split(' ')[0];if(x.pk){const pk=Math.ceil(n/x.pk[0]-1e-9);sub=pk+' '+(pk===1?x.pk[1]:x.pk[2])}
if(id==='huevo'&&n>12){const ct=Math.ceil(n/30-1e-9);sub=ct+(ct===1?' cartón':' cartones')+' de 30'}
if(id==='aceite')sub='Unos '+Math.ceil(G/0.92/10)*10+' ml';}
else{q=gramsTxt(G);if(x.pk){const pk=Math.ceil(G/x.pk[0]-1e-9);sub=pk+' '+(pk===1?x.pk[1]:x.pk[2])}
if(x.r&&x.r>1)sub=(sub?sub+' · ':'')+(x.rl||'peso crudo');if(x.r&&x.r<1)sub=(sub?sub+' · ':'')+'en seco'}
return{id,n:x.n,cat:x.cat,q,sub}}).sort((a,b)=>a.cat-b.cat||a.n.localeCompare(b.n))}
function cookList(m,sc){const eat=kAgg(m,sc),out=[];
for(const id in eat){const x=FD[id];if(id==='harina'){const n=Math.round(eat[id]/40);out.push({cat:2,n:'Arepas pequeñas',q:n+(n===1?' arepa':' arepas'),sub:'Con '+Math.round(eat[id])+' g de harina; se hacen frescas o se guardan cocidas'});continue}
if(!x.r||x.as)continue;out.push({cat:x.cat,n:x.s.charAt(0).toUpperCase()+x.s.slice(1),q:gramsTxt(eat[id])+' cocido',sub:x.r>1?'Unos '+gramsTxt(eat[id]*x.r)+' en crudo':'Unos '+gramsTxt(eat[id]*x.r)+' en seco'})}
if(eat.platano)out.push({cat:3,n:'Plátano maduro horneado',q:gramsTxt(eat.platano)+' cocido',sub:'Unos '+Math.ceil(eat.platano/200-1e-9)+' plátanos'});
return out.sort((a,b)=>a.cat-b.cat)}
function fillWeek(m){const w=mww(m),k=weekIdx(m),A=RC[1],C=RC[3],D=RC[0],M=RC[2];
w.d.forEach((d,i)=>{const bt=i<3?0:1;
if(!d[0])d[0]=D[(i+k)%D.length][0];if(!d[1])d[1]=A[(2*k+bt)%A.length][0];if(!d[2])d[2]=M[(i+k)%M.length][0];if(!d[3])d[3]=C[(2*k+bt+1)%C.length][0];if(d[4]===''||d[4]===undefined)d[4]='s1'})}
// Macros del día: gris si falta, verde si se cumple, rojo si se pasa (la proteína de más no es un aviso).
function mac(lbl,v,t,u,isP){const pc=v/t,cls=pc<.9?'':pc>1.1&&!isP?'hi':'ok';return'<div><small>'+lbl+'</small><b class="num">'+r0(v)+'<small>/'+r0(t)+u+'</small></b><span class="tr"><i class="'+cls+'" style="width:'+Math.min(100,pc*100)+'%"></i></span></div>'}
const kSel=()=>{const w=mwr(kW);return w?w.d[kD]:['','','','','']};
// Opciones de cada comida: la primera es dejarla vacía.
const kOpts=sl=>[''].concat(RC[sl].map(x=>x[0])),kIdx=sl=>Math.max(0,kOpts(sl).indexOf(kSel()[sl]));
const kPos=(sl,i)=>i?i+' de '+RC[sl].length:'';

function renderPlan(){const m=kW,tm=monday(today());
$('kWeek').textContent='Semana del '+nice(m)+(m===tm?' (esta)':m===addD(tm,7)?' (próxima)':'');
$('kPlan').innerHTML='<div class="kdays" role="group" aria-label="Día">'+[0,1,2,3,4,5,6].map(i=>{const s=addD(m,i);return'<button class="kd" data-kd="'+i+'" aria-pressed="'+(i===kD)+'">'+(s===today()?'Hoy':DN[parse(s).getDay()].slice(0,3))+'<small>'+parse(s).getDate()+'</small><i></i></button>'}).join('')+'</div>'+
'<div class="kfill" id="kFillBox"></div><div><div class="kmac" id="kMac"></div>'+
KSLOT.map((sn,sl)=>'<section class="kslot"><div class="khead"><h3>'+sn+'</h3><span id="kn'+sl+'"></span><button class="ib" data-kstep="-1" data-sl="'+sl+'" aria-label="'+sn+': opción anterior">'+IC.l+'</button><button class="ib" data-kstep="1" data-sl="'+sl+'" aria-label="'+sn+': opción siguiente">'+IC.r+'</button></div>'+
'<div class="krail" data-sl="'+sl+'">'+kOpts(sl).map(id=>{const x=REC[id];return x?'<article class="kopt"><b>'+esc(x.n)+'</b><span class="num">'+r0(x.m.k)+' kcal · '+r0(x.m.p)+' g de proteína</span><small>'+x.it.map(ingTxt).join(', ')+'</small></article>':'<article class="kopt none"><b>'+(sl===4?'Sin snack':'Sin elegir')+'</b><small>Desliza para ver opciones</small></article>'}).join('')+'</div></section>').join('')+'</div>'+
'<div class="ktools"><button class="kb" id="kRep">Repetir este día de '+KSCN[kD<3?'a':'b']+'</button><button class="kb" id="kCopy"'+(mwr(addD(m,-7))?'':' disabled')+'>Repetir la semana anterior</button><button class="kb" id="kClr">'+(kClear?'Toca otra vez para vaciar':'Vaciar la semana')+'</button></div>';
updatePlan();placeRails()}
// Lo que cambia al elegir una comida. No toca las tarjetas, para no interrumpir el gesto.
function updatePlan(){const m=kW,dm=dayMac(m,kD);
$('kMac').innerHTML=mac('Calorías',dm.k,TGT.k,'')+mac('Proteína',dm.p,TGT.p,' g',1)+mac('Carbos',dm.c,TGT.c,' g')+mac('Grasa',dm.f,TGT.f,' g');
$('kFillBox').innerHTML=weekFull(m)?'<span class="done">'+IC.ok+'Semana completa</span>':'<button class="btn full" id="kFill">Llenar lo que falta</button>';
document.querySelectorAll('.kd').forEach((b,i)=>b.querySelector('i').classList.toggle('on',dayFull(m,i)));
KSLOT.forEach((n,sl)=>{const i=kIdx(sl);$('kn'+sl).textContent=kPos(sl,i);document.querySelectorAll('[data-kstep][data-sl="'+sl+'"]').forEach(b=>{b.disabled=b.dataset.kstep==='1'?i>=RC[sl].length:i<=0});
document.querySelectorAll('.krail[data-sl="'+sl+'"] .kopt').forEach((c,x)=>c.classList.toggle('on',x===i))});
$('kRep').disabled=!dayRecs(m,kD).length;$('kClr').disabled=!mwr(m)}
function setMeal(sl,i){if(i===kIdx(sl))return;mww(kW).d[kD][sl]=kOpts(sl)[i];saveMenu();updatePlan()}

// Tarjetas: se deslizan con el desplazamiento propio del navegador, que ya distingue horizontal de vertical.
// Solo cuenta como elección si la persona movió la fila; las posiciones que pone la app no cambian el menú.
// kRails: filas que la persona movió y todavía no se asientan (puede haber más de una si va rápido).
const kRails=new Set();let kTouch=false,kT=null;
const railX=(rail,i)=>rail.children[i].offsetLeft-rail.children[0].offsetLeft;
function placeRails(){kRails.clear();clearTimeout(kT);document.querySelectorAll('.krail').forEach(x=>{x.scrollLeft=railX(x,kIdx(Number(x.dataset.sl)))})}
// Elige la tarjeta más cercana a la posición actual.
function railPick(x){if(!x||!x.clientWidth)return;let b=0;for(let i=1;i<x.children.length;i++)if(Math.abs(railX(x,i)-x.scrollLeft)<Math.abs(railX(x,b)-x.scrollLeft))b=i;setMeal(Number(x.dataset.sl),b)}
function railEnd(){clearTimeout(kT);kT=setTimeout(()=>{if(kTouch)return;kRails.forEach(railPick);kRails.clear();renderList()},180)}
$('kPlan').addEventListener('touchstart',ev=>{kTouch=true;const x=ev.target.closest('.krail');if(x)kRails.add(x)},{passive:true});
['touchend','touchcancel'].forEach(n=>$('kPlan').addEventListener(n,ev=>{kTouch=ev.touches.length>0;if(kRails.size)railEnd()},{passive:true}));
$('kPlan').addEventListener('wheel',ev=>{const x=ev.target.closest('.krail');if(x&&(ev.deltaX||ev.shiftKey))kRails.add(x)},{passive:true});
$('kPlan').addEventListener('scroll',ev=>{if(kRails.has(ev.target)){railPick(ev.target);railEnd()}},true);
addEventListener('resize',()=>{if(!$('v-cocina').hidden&&!kTouch)placeRails()});

function renderKitchen(){renderPlan();renderList()}
function renderList(){const m=kW,w=mwr(m);
const items=kMode==='buy'?buyList(m,kScope):cookList(m,kScope),ck=w&&w.chk||{},done=items.filter(it=>ck[kScope+':'+it.id]).length;
let L='<div class="chead"><h3>'+(kMode==='buy'?'Lista del súper':'Qué cocinar')+'</h3>'+(kMode==='buy'&&items.length?'<span class="count">'+done+' de '+items.length+'</span>':'')+'</div>'+
'<div class="ktabs two" role="group" aria-label="Vista"><button class="kt" data-km="buy" aria-pressed="'+(kMode==='buy')+'">Comprar</button><button class="kt" data-km="cook" aria-pressed="'+(kMode==='cook')+'">Cocinar</button></div>'+
'<div class="ktabs" role="group" aria-label="Días"><button class="kt" data-ksc="all" aria-pressed="'+(kScope==='all')+'">Semana</button><button class="kt" data-ksc="a" aria-pressed="'+(kScope==='a')+'">Lun a mié</button><button class="kt" data-ksc="b" aria-pressed="'+(kScope==='b')+'">Jue a dom</button></div>';
if(!items.length)L+='<p class="kempty">Sin comidas elegidas</p>';
else{let cat=-1;
items.forEach(it=>{if(it.cat!==cat){cat=it.cat;L+='<h4 class="kcat">'+KCATS[cat]+'</h4>'}
if(kMode==='buy'){const key=kScope+':'+it.id,on=!!ck[key];L+='<button class="ki" data-ki="'+key+'" aria-pressed="'+on+'"><span class="chk">'+IC.ok+'</span><span class="nm">'+esc(it.n)+(it.sub?'<small>'+esc(it.sub)+'</small>':'')+'</span><span class="qt">'+esc(it.q)+'</span></button>'}
else L+='<div class="kc"><span>'+esc(it.n)+(it.sub?'<small>'+esc(it.sub)+'</small>':'')+'</span><b>'+esc(it.q)+'</b></div>'});
L+='<div class="ktools"><button class="btn full'+(weekFull(m)?'':' ghost')+'" id="kSend">Enviar la lista</button></div>'}
$('kList').innerHTML=L}
function listText(){const m=kW,items=kMode==='buy'?buyList(m,kScope):cookList(m,kScope),ck=(mwr(m)||{}).chk||{};let cat=-1,t=(kMode==='buy'?'Lista del súper':'Qué cocinar')+' · semana del '+nice(m)+' ('+KSCN[kScope]+')\n';
items.forEach(it=>{if(kMode==='buy'&&ck[kScope+':'+it.id])return;if(it.cat!==cat){cat=it.cat;t+='\n'+KCATS[cat]+'\n'}t+='- '+it.n+': '+it.q+(it.sub?' ('+it.sub+')':'')+'\n'});return t}
$('v-cocina').addEventListener('click',async ev=>{const t=ev.target.closest('button');if(!t||t.disabled)return;const m=kW;
if(t.id==='kPrev'){kW=addD(kW,-7);kClear=0}
else if(t.id==='kNext'){kW=addD(kW,7);kClear=0}
else if(t.dataset.kd!==undefined){kD=Number(t.dataset.kd)}
else if(t.dataset.km){kMode=t.dataset.km}
else if(t.dataset.ksc){kScope=t.dataset.ksc}
else if(t.dataset.kstep){const sl=Number(t.dataset.sl),i=kIdx(sl)+Number(t.dataset.kstep),x=document.querySelector('.krail[data-sl="'+sl+'"]');kRails.delete(x);setMeal(sl,i);renderList();
x.scrollTo({left:railX(x,i),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
else if(t.id==='kFill'){fillWeek(m);saveMenu();toast('Semana llenada. Cambia lo que quieras.')}
else if(t.id==='kCopy'){const p=mwr(addD(m,-7));if(!p)return;const w=mww(m);w.d=p.d.map(d=>d.slice());saveMenu();toast('Copiaste el menú de la semana anterior')}
else if(t.id==='kClr'){if(!kClear){kClear=1;$('kClr').textContent='Toca otra vez para vaciar';setTimeout(()=>{kClear=0;if($('kClr'))$('kClr').textContent='Vaciar la semana'},4000);return}kClear=0;delete cfg.menu[m];saveMenu()}
else if(t.id==='kRep'){const w=mww(m),src=w.d[kD].slice();KSC[kD<3?'a':'b'].forEach(i=>{if(i!==kD)w.d[i]=src.slice()});saveMenu();toast('Repetiste el '+DN[parse(addD(m,kD)).getDay()].toLowerCase()+' de '+KSCN[kD<3?'a':'b'])}
else if(t.dataset.ki){const w=mww(m),k=t.dataset.ki;w.chk[k]=!w.chk[k];if(!w.chk[k])delete w.chk[k];saveMenu();t.setAttribute('aria-pressed',!!w.chk[k]);$('kList').querySelector('.count').textContent=$('kList').querySelectorAll('.ki[aria-pressed=true]').length+' de '+$('kList').querySelectorAll('.ki').length;return}
else if(t.id==='kSend'){const txt=listText();try{if(navigator.share){await navigator.share({text:txt});return}await navigator.clipboard.writeText(txt);toast('Lista copiada: pégala donde quieras')}catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(txt);toast('Lista copiada: pégala donde quieras')}catch(e2){toast('No se pudo copiar la lista','red')}}return}
else return;
renderKitchen()});
