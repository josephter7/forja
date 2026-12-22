// Pestaña Ajustes: fecha de inicio del plan, descansos, respaldo y restauración.
function renderSettings(){$('v-ajustes').innerHTML='<div class="vh"><div><h2>Ajustes</h2><p>Todo se guarda en este dispositivo.</p></div></div>'+
'<div class="card"><label class="lbl" for="startIn">Inicio del plan (lunes de la semana 1)</label><input class="inp" type="date" id="startIn" style="margin-top:8px" value="'+startDate()+'"><p class="sub">Si eliges otro día, se usa el lunes de esa semana. Cambiarlo no borra nada.</p></div>'+
'<div class="card"><span class="lbl">Descanso en el modo en vivo</span><p class="sub" style="margin-top:8px">Entre vueltas del circuito</p><div class="seg" style="margin-top:6px">'+[60,90,120,150].map(v=>'<button data-rest="'+v+'" aria-pressed="'+((cfg.rest>0?cfg.rest:90)===v)+'">'+v+' s</button>').join('')+'</div>'+
'<p class="sub" style="margin-top:12px">Al cambiar de ejercicio dentro de la vuelta</p><div class="seg" style="margin-top:6px">'+[0,15,30,45].map(v=>'<button data-trs="'+v+'" aria-pressed="'+((cfg.trs>=0?cfg.trs:15)===v)+'">'+v+' s</button>').join('')+'</div></div>'+
'<div class="card"><span class="lbl">Respaldo</span><p class="sub">Copia tus datos para guardarlos o pasarlos a otro dispositivo.</p><button class="btn ghost sm" id="copyBk" style="margin-top:10px">Copiar respaldo</button>'+
'<label class="sub" for="impTxt" style="display:block;margin-top:16px">Restaurar: pega aquí el texto copiado</label><textarea class="inp" id="impTxt" rows="3" style="margin-top:6px"></textarea><button class="btn ghost sm" id="impBtn" style="margin-top:8px">Restaurar</button></div>'}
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
