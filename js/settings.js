// Pestaña Ajustes: fecha de inicio del plan, descansos, respaldo y restauración.
function renderSettings(){const seg=(at,vs,cur)=>'<div class="seg">'+vs.map(v=>'<button data-'+at+'="'+v+'" aria-pressed="'+(cur===v)+'">'+v+' s</button>').join('')+'</div>';
$('v-ajustes').innerHTML='<div class="vh"><h2>Ajustes</h2></div>'+
'<div class="card"><h3><label for="startIn">Inicio del plan</label></h3><p class="sub">Lunes de la semana 1. Cambiarlo no borra nada.</p><input class="inp" type="date" id="startIn" value="'+startDate()+'"></div>'+
'<div class="card"><h3>Descansos</h3><p class="sub">Entre vueltas</p>'+seg('rest',[60,90,120,150],restT())+'<p class="sub">Entre ejercicios</p>'+seg('trs',[0,15,30,45],trsT())+'</div>'+
'<div class="card"><h3>Respaldo</h3><p class="sub">Tus datos solo están en este dispositivo.</p><button class="btn full" id="copyBk">Copiar respaldo</button>'+
'<textarea class="inp" id="impTxt" rows="3" placeholder="Pega aquí un respaldo" aria-label="Respaldo para restaurar"></textarea><button class="btn ghost full" id="impBtn">Restaurar</button></div>'}
let armed=0;
$('v-ajustes').addEventListener('change',ev=>{if(ev.target.id==='startIn'&&ev.target.value){cfg.start=monday(ev.target.value);saveCfg();renderAll();toast('La semana 1 empieza el '+nice(cfg.start))}});
$('v-ajustes').addEventListener('click',async ev=>{const t=ev.target.closest('button');if(!t)return;
if(t.dataset.rest){cfg.rest=Number(t.dataset.rest);saveCfg();renderSettings()}
else if(t.dataset.trs){cfg.trs=Number(t.dataset.trs);saveCfg();renderSettings()}
else if(t.id==='copyBk'){try{await navigator.clipboard.writeText(JSON.stringify({days,cfg,inv}));toast('Respaldo copiado')}catch(e){toast('No se pudo copiar','red')}}
else if(t.id==='impBtn'){let o;try{o=JSON.parse($('impTxt').value)}catch(e){return toast('Ese texto no es un respaldo válido','red')}
if(!o||typeof o!=='object'||!o.days)return toast('Ese texto no es un respaldo válido','red');
if(!armed){armed=1;t.textContent='Toca otra vez para reemplazar todo';setTimeout(()=>{armed=0;if($('impBtn'))$('impBtn').textContent='Restaurar'},5000);return}
armed=0;days=o.days||{};cfg=o.cfg||{};inv=o.inv||{};flush();renderAll();toast('Respaldo restaurado','gold')}});
