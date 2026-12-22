// Arranque: pestañas, enlaces internos y registro del modo sin conexión.
let TAB='hoy';
function tab(t,quiet){if(!$('v-'+t))t='hoy';const from=TAB;TAB=t;document.querySelectorAll('.view').forEach(v=>{const on=v.id==='v-'+t;if(on&&v.hidden){v.hidden=false;v.style.animation='none';void v.offsetWidth;v.style.animation=''}else v.hidden=!on});
document.querySelectorAll('.tb').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t));if(t==='progreso')renderProgress();if(t==='cocina')placeRails();if(t==='hoy'&&from!=='hoy')keepOpen(renderToday);if(!quiet){try{history.replaceState(null,'','#'+t)}catch(e){}scrollTo(0,0)}}
document.querySelector('.tabs').addEventListener('click',ev=>{const b=ev.target.closest('.tb');if(b){buzz(8);tab(b.dataset.tab)}});
document.addEventListener('click',ev=>{const g=ev.target.closest('[data-go]');if(g){ev.preventDefault();tab(g.dataset.go)}});
function renderAll(){renderToday();renderKitchen();renderProgress();renderSettings()}
load();renderAll();tab((location.hash||'#hoy').slice(1),true);
// Si se cerró la app a mitad de un entrenamiento, se puede retomar desde Hoy.
// Modo sin conexión: solo en la app publicada (https, fuera de un marco).
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&window.top===window)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
