// Utilidades: DOM, fechas (formato 'AAAA-MM-DD', hora local) y números.
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
const monday=s=>{const d=parse(s);d.setDate(d.getDate()-(d.getDay()+6)%7);return ymd(d)};
const today=()=>ymd(new Date());
const diff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const nice=s=>{const d=parse(s);return d.getDate()+' '+MN[d.getMonth()]};
const fmt=n=>(Math.round(n*10)/10).toLocaleString('es-VE');
const r0=n=>Math.round(n).toLocaleString('es-VE');
// Número para mostrar en un campo, con coma decimal.
const dec=n=>String(Number(n)).replace('.',',');
const num=v=>parseFloat(String(v).replace(',','.'));
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p||12)}catch(e){}};
const IC={l:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',r:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};

// Avisos breves en la parte de abajo (o arriba, durante el entrenamiento en vivo).
const tq=[];let tbusy=false;
function toast(t,cls){tq.push([t,cls||'']);if(!tbusy)nextToast()}
function nextToast(){const it=tq.shift(),el=$('toast');if(!it){tbusy=false;return}tbusy=true;el.textContent=it[0];el.className='toast show '+it[1];setTimeout(()=>{el.className='toast';setTimeout(nextToast,250)},it[1]?2400:1600)}
