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
function bar(lbl,v,t,u,isP){const pc=v/t,cls=isP?(pc>=.9?'':'lo'):(pc<.9?'lo':pc>1.1?'hi':'');return'<div class="mr"><span>'+lbl+'</span><div class="tr"><i class="'+cls+'" style="width:'+Math.min(100,pc*100)+'%"></i></div><span>'+r0(v)+' / '+r0(t)+' '+u+'</span></div>'}
function renderKitchen(){const m=kW,w=mwr(m),tm=monday(today());
$('kWeek').textContent='Semana del '+nice(m)+(m===tm?' (esta)':m===addD(tm,7)?' (próxima)':'');

let h='<h3>Menú de la semana</h3><p class="sub">Una opción por comida, calculadas para 2.300 kcal y 180 g de proteína al día.</p>'+
'<div class="ktools"><button class="kb main" id="kFill">Llenar lo que falta</button><button class="kb" id="kCopy"'+(mwr(addD(m,-7))?'':' disabled')+'>Repetir la semana anterior</button><button class="kb" id="kClr"'+(w?'':' disabled')+'>'+(kClear?'Toca otra vez para vaciar':'Vaciar')+'</button></div>'+

'<div class="kdays" role="group" aria-label="Día">'+[0,1,2,3,4,5,6].map(i=>{const s=addD(m,i);return'<button class="kd" data-kd="'+i+'" aria-pressed="'+(i===kD)+'">'+DN[parse(s).getDay()].slice(0,3)+'<small>'+parse(s).getDate()+'</small><i class="'+(dayFull(m,i)?'on':'')+'"></i></button>'}).join('')+'</div>';
const sel=w?w.d[kD]:['','','','',''];
KSLOT.forEach((sn,sl)=>{const cur=REC[sel[sl]];
h+='<div class="kslot"><label for="ks'+sl+'">'+sn+'</label><select id="ks'+sl+'" data-ks="'+sl+'"><option value="">'+(sl===4?'Sin snack':'Sin elegir')+'</option>'+
RC[sl].map(([id])=>{const r=REC[id];return'<option value="'+id+'"'+(sel[sl]===id?' selected':'')+'>'+esc(r.n)+' · '+r0(r.m.k)+' kcal · '+r0(r.m.p)+' g prot.</option>'}).join('')+'</select>'+
(cur?'<small>'+cur.it.map(ingTxt).join(' · ')+'</small>':'')+'</div>'});
const dm=dayMac(m,kD),bt=kD<3?'a':'b';
h+='<div class="kmac"><h4>Total del '+DN[parse(addD(m,kD)).getDay()].toLowerCase()+'</h4>'+bar('Calorías',dm.k,TGT.k,'kcal')+bar('Proteína',dm.p,TGT.p,'g',1)+bar('Carbohidratos',dm.c,TGT.c,'g')+bar('Grasa',dm.f,TGT.f,'g')+'</div>'+
'<div class="ktools" style="margin-top:12px"><button class="kb" id="kRep"'+(dayRecs(m,kD).length?'':' disabled')+'>Repetir este día de '+KSCN[bt]+'</button></div>';
$('kPlan').innerHTML=h;
let L='<h3>'+(kMode==='buy'?'Lista del súper':'Qué cocinar')+'</h3><p class="sub">'+(kMode==='buy'?'Las carnes van en peso crudo y los granos en seco: así se compran.':'Lo que tienes que dejar listo en la tanda, ya cocido.')+'</p>'+
'<div class="ktabs two" role="group" aria-label="Vista"><button class="kt" data-km="buy" aria-pressed="'+(kMode==='buy')+'">Comprar</button><button class="kt" data-km="cook" aria-pressed="'+(kMode==='cook')+'">Cocinar</button></div>'+
'<div class="ktabs" role="group" aria-label="Días"><button class="kt" data-ksc="all" aria-pressed="'+(kScope==='all')+'">Toda la semana</button><button class="kt" data-ksc="a" aria-pressed="'+(kScope==='a')+'">Lun a mié</button><button class="kt" data-ksc="b" aria-pressed="'+(kScope==='b')+'">Jue a dom</button></div>';
const items=kMode==='buy'?buyList(m,kScope):cookList(m,kScope);
if(!items.length)L+='<p class="kempty">Todavía no hay comidas elegidas para '+KSCN[kScope]+'. Toca «Llenar lo que falta» para empezar.</p>';
else{let cat=-1;const ck=w?w.chk:{};let done=0;
items.forEach(it=>{if(it.cat!==cat){cat=it.cat;L+='<h4 class="kcat">'+KCATS[cat]+'</h4>'}
if(kMode==='buy'){const key=kScope+':'+it.id,on=!!ck[key];if(on)done++;L+='<button class="ki" data-ki="'+key+'" aria-pressed="'+on+'"><span class="bx"></span><span class="nm">'+esc(it.n)+(it.sub?'<small>'+esc(it.sub)+'</small>':'')+'</span><span class="qt">'+esc(it.q)+'</span></button>'}
else L+='<div class="kc"><span>'+esc(it.n)+(it.sub?'<small>'+esc(it.sub)+'</small>':'')+'</span><b>'+esc(it.q)+'</b></div>'});
if(kMode==='buy')L+='<div class="kprog"><span>'+done+' de '+items.length+'</span><div class="bar"><i style="width:'+(100*done/items.length)+'%"></i></div></div>';
L+='<div class="ktools" style="margin-top:14px"><button class="kb main" id="kSend">Enviar la lista</button></div>'}
$('kList').innerHTML=L}
function listText(){const m=kW,items=kMode==='buy'?buyList(m,kScope):cookList(m,kScope),ck=(mwr(m)||{}).chk||{};let cat=-1,t=(kMode==='buy'?'Lista del súper':'Qué cocinar')+' · semana del '+nice(m)+' ('+KSCN[kScope]+')\n';
items.forEach(it=>{if(kMode==='buy'&&ck[kScope+':'+it.id])return;if(it.cat!==cat){cat=it.cat;t+='\n'+KCATS[cat]+'\n'}t+='- '+it.n+': '+it.q+(it.sub?' ('+it.sub+')':'')+'\n'});return t}
$('v-cocina').addEventListener('click',async ev=>{const t=ev.target.closest('button');if(!t||t.disabled)return;const m=kW;
if(t.id==='kPrev'){kW=addD(kW,-7);kClear=0}
else if(t.id==='kNext'){kW=addD(kW,7);kClear=0}
else if(t.dataset.kd!==undefined){kD=Number(t.dataset.kd)}
else if(t.dataset.km){kMode=t.dataset.km}
else if(t.dataset.ksc){kScope=t.dataset.ksc}
else if(t.id==='kFill'){fillWeek(m);saveMenu();toast('Semana llenada. Cambia lo que quieras.')}
else if(t.id==='kCopy'){const p=mwr(addD(m,-7));if(!p)return;const w=mww(m);w.d=p.d.map(d=>d.slice());saveMenu();toast('Copiaste el menú de la semana anterior')}
else if(t.id==='kClr'){if(!kClear){kClear=1;renderKitchen();setTimeout(()=>{kClear=0;if($('kClr'))$('kClr').textContent='Vaciar'},4000);return}kClear=0;delete cfg.menu[m];saveMenu()}
else if(t.id==='kRep'){const w=mww(m),src=w.d[kD].slice();KSC[kD<3?'a':'b'].forEach(i=>{if(i!==kD)w.d[i]=src.slice()});saveMenu();toast('Repetiste el '+DN[parse(addD(m,kD)).getDay()].toLowerCase()+' de '+KSCN[kD<3?'a':'b'])}
else if(t.dataset.ki){const w=mww(m),k=t.dataset.ki;w.chk[k]=!w.chk[k];if(!w.chk[k])delete w.chk[k];saveMenu();}
else if(t.id==='kSend'){const txt=listText();try{if(navigator.share){await navigator.share({text:txt});return}await navigator.clipboard.writeText(txt);toast('Lista copiada: pégala donde quieras')}catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(txt);toast('Lista copiada: pégala donde quieras')}catch(e2){toast('No se pudo copiar la lista','red')}}return}
else return;
renderKitchen()});
$('v-cocina').addEventListener('change',ev=>{const t=ev.target;if(!t.dataset.ks)return;const m=kW,w=mww(m);w.d[kD][Number(t.dataset.ks)]=t.value;saveMenu();renderKitchen();const s=$('ks'+t.dataset.ks);if(s)s.focus()});