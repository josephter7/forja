// Pestaña Progreso: resumen, gráficas interactivas (peso, cargas, entrenamientos) y récords.
// Gráficas hechas a mano en SVG: lineSVG / barSVG guardan sus datos en CH para mostrar el valor al tocar.
const CH={};let WR='12',LX=null,UIDC=0;
function lineSVG(id,pts,unit){const Wd=600,H=210,pl=38,pr=14,pt=14,pb=28;if(!pts.length)return'';
let lo=Math.min(...pts.map(p=>p.y)),hi=Math.max(...pts.map(p=>p.y));if(hi-lo<2){lo-=1;hi+=1}const pad2=(hi-lo)*.15;lo-=pad2;hi+=pad2;
const X=i=>pts.length===1?(pl+Wd-pr)/2:pl+(Wd-pl-pr)*i/(pts.length-1),Y=v=>pt+(H-pt-pb)*(1-(v-lo)/(hi-lo));
const ticks=[0,1,2,3].map(k=>lo+(hi-lo)*k/3);const u='g'+(++UIDC);
let s='<svg viewBox="0 0 '+Wd+' '+H+'" role="img" aria-label="Gráfica"><defs><linearGradient id="'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fc99a" stop-opacity=".22"/><stop offset="1" stop-color="#3fc99a" stop-opacity="0"/></linearGradient></defs>';
ticks.forEach(t=>{s+='<line class="gl" x1="'+pl+'" x2="'+(Wd-pr)+'" y1="'+Y(t).toFixed(1)+'" y2="'+Y(t).toFixed(1)+'"/><text class="ax" x="'+(pl-8)+'" y="'+(Y(t)+4).toFixed(1)+'" text-anchor="end">'+fmt(Math.round(t*10)/10)+'</text>'});
const lbl=[0,Math.floor((pts.length-1)/2),pts.length-1].filter((v,i,a)=>a.indexOf(v)===i);lbl.forEach(i=>{s+='<text class="ax" x="'+X(i).toFixed(1)+'" y="'+(H-8)+'" text-anchor="'+(i===0&&pts.length>1?'start':i===pts.length-1&&pts.length>1?'end':'middle')+'">'+pts[i].x+'</text>'});
const d=pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.y).toFixed(1)).join(' ');
if(pts.length>1)s+='<path d="'+d+' L'+X(pts.length-1).toFixed(1)+' '+(H-pb)+' L'+X(0).toFixed(1)+' '+(H-pb)+'Z" fill="url(#'+u+')"/><path class="ln" d="'+d+'"/>';
if(pts.length<=24)pts.forEach((p,i)=>{s+='<circle class="pt" cx="'+X(i).toFixed(1)+'" cy="'+Y(p.y).toFixed(1)+'" r="3.5"/>'});
s+='<line class="xh" id="'+id+'x" y1="'+pt+'" y2="'+(H-pb)+'" x1="0" x2="0" visibility="hidden"/><circle id="'+id+'d" r="5.5" fill="#3fc99a" stroke="#14171c" stroke-width="2" visibility="hidden"/><rect x="'+pl+'" y="0" width="'+(Wd-pl-pr)+'" height="'+H+'" fill="transparent"/></svg><div class="tip" id="'+id+'t"></div>';
CH[id]={t:'l',n:pts.length,X,Y,pts,Wd,H,pl,pr,unit};return s}
function barSVG(id,bars,unit){const Wd=600,H=200,pl=38,pr=10,pt=12,pb=28,mx=Math.max(5,...bars.map(b=>b.y))*1.1,bw=(Wd-pl-pr)/bars.length;
const Y=v=>pt+(H-pt-pb)*(1-v/mx);let s='<svg viewBox="0 0 '+Wd+' '+H+'" role="img" aria-label="Gráfica de barras">';
[0,.5,1].forEach(k=>{const v=Math.round(mx*k/1.1);s+='<line class="gl" x1="'+pl+'" x2="'+(Wd-pr)+'" y1="'+Y(v).toFixed(1)+'" y2="'+Y(v).toFixed(1)+'"/><text class="ax" x="'+(pl-8)+'" y="'+(Y(v)+4).toFixed(1)+'" text-anchor="end">'+v+'</text>'});
bars.forEach((b,i)=>{const x=pl+bw*i+bw*.18,w=bw*.64,y=Y(b.y),h2=H-pb-y;s+='<path class="bx'+(b.cur?' cur':'')+'" data-i="'+i+'" d="M'+x.toFixed(1)+' '+(H-pb)+' L'+x.toFixed(1)+' '+(y+Math.min(4,h2)).toFixed(1)+' Q'+x.toFixed(1)+' '+y.toFixed(1)+' '+(x+Math.min(4,h2)).toFixed(1)+' '+y.toFixed(1)+' L'+(x+w-Math.min(4,h2)).toFixed(1)+' '+y.toFixed(1)+' Q'+(x+w).toFixed(1)+' '+y.toFixed(1)+' '+(x+w).toFixed(1)+' '+(y+Math.min(4,h2)).toFixed(1)+' L'+(x+w).toFixed(1)+' '+(H-pb)+'Z"/>';
if(i%2===(bars.length-1)%2)s+='<text class="ax" x="'+(x+w/2).toFixed(1)+'" y="'+(H-8)+'" text-anchor="middle">'+b.x+'</text>'});
s+='<rect x="'+pl+'" y="0" width="'+(Wd-pl-pr)+'" height="'+H+'" fill="transparent"/></svg><div class="tip" id="'+id+'t"></div>';CH[id]={t:'b',bars,bw,pl,Wd,H,Y,unit};return s}
function chartMove(el,ev){const id=el.dataset.ch,c=CH[id];if(!c)return;const svg=el.querySelector('svg'),r=svg.getBoundingClientRect(),sx=(ev.clientX-r.left)*c.Wd/r.width,tip=$(id+'t');
if(c.t==='l'){let i=c.n===1?0:Math.round((sx-c.pl)/((c.Wd-c.pl-c.pr)/(c.n-1)));i=Math.max(0,Math.min(c.n-1,i));const p=c.pts[i],x=c.X(i),y=c.Y(p.y);
const xh=$(id+'x'),dt=$(id+'d');xh.setAttribute('x1',x);xh.setAttribute('x2',x);xh.setAttribute('visibility','visible');dt.setAttribute('cx',x);dt.setAttribute('cy',y);dt.setAttribute('visibility','visible');
tip.innerHTML='<b>'+fmt(p.y)+' '+c.unit+'</b><span>'+p.t+'</span>';tip.style.left=Math.max(60,Math.min(r.width-60,x*r.width/c.Wd))+'px';tip.style.top=(y*r.height/c.H)+'px';tip.style.opacity=1}
else{let i=Math.floor((sx-c.pl)/c.bw);if(i<0||i>=c.bars.length){chartOut(el);return}const b=c.bars[i];el.querySelectorAll('.bx').forEach(p=>p.classList.toggle('dim',Number(p.dataset.i)!==i));
tip.innerHTML='<b>'+b.y+' '+c.unit+'</b><span>'+b.t+'</span>';tip.style.left=Math.max(60,Math.min(r.width-60,(c.pl+c.bw*(i+.5))*r.width/c.Wd))+'px';tip.style.top=(c.Y(b.y)*r.height/c.H)+'px';tip.style.opacity=1}}
function chartOut(el){const id=el.dataset.ch,c=CH[id];if(!c)return;const tip=$(id+'t');if(tip)tip.style.opacity=0;if(c.t==='l'){const a=$(id+'x'),b=$(id+'d');if(a)a.setAttribute('visibility','hidden');if(b)b.setAttribute('visibility','hidden')}else el.querySelectorAll('.bx').forEach(p=>p.classList.remove('dim'))}
const vp=$('v-progreso');
vp.addEventListener('pointermove',ev=>{const el=ev.target.closest('.chart');if(el)chartMove(el,ev)});
vp.addEventListener('pointerdown',ev=>{const el=ev.target.closest('.chart');if(el)chartMove(el,ev)});
vp.addEventListener('pointerout',ev=>{const el=ev.target.closest('.chart');if(el&&!el.contains(ev.relatedTarget))chartOut(el)});
function liftSeries(){const by={};Object.keys(days).sort().forEach(s=>{for(const k in days[s].lifts||{}){const l=days[s].lifts[k];if(l&&l.kg>0&&EXN[k])(by[k]=by[k]||[]).push({x:nice(s),y:Number(l.kg),t:nice(s)+' · '+fmt(l.kg)+' kg × '+(l.reps||'?')})}});return by}

function renderProgress(){const ds=Object.keys(days).sort(),tw=monday(today());
const tr=ds.filter(trained),np=ds.reduce((a,s)=>a+Object.values(days[s].lifts||{}).filter(l=>l&&l.pr).length,0);
let wkTr=0;for(let i=0;i<7;i++)if(trained(addD(tw,i)))wkTr++;
let h='<div class="vh"><div><h2>Progreso</h2><p>Toca o desliza sobre las gráficas para ver cada valor.</p></div></div>';
h+='<div class="tiles">'+[[wkTr+'/5','entrenamientos esta semana'],[tr.length,'entrenamientos en total'],[np,'récords'],[ds.filter(s=>days[s].w>0).length,'pesajes']].map(([v,t])=>'<div class="tile"><b>'+v+'</b><span>'+t+'</span></div>').join('')+'</div>';
const wk={};for(const s in days){const v=Number(days[s].w);if(v>0){const m=monday(s);(wk[m]=wk[m]||[]).push(v)}}
let ks=Object.keys(wk).sort();if(WR==='12')ks=ks.slice(-12);else if(WR==='26')ks=ks.slice(-26);
const wp=ks.map(k=>{const a=wk[k],v=a.reduce((x,y)=>x+y,0)/a.length;return{x:nice(k),y:Math.round(v*10)/10,t:'Semana del '+nice(k)+' · '+a.length+(a.length===1?' pesaje':' pesajes')}});
h+='<div class="card"><div class="chead"><div><span class="lbl">Peso · promedio semanal</span>'+(wp.length?'<div class="big num">'+fmt(wp.at(-1).y)+' kg'+(wp.length>1?'<small>'+(wp.at(-1).y-wp[0].y>0?'+':'')+fmt(Math.round((wp.at(-1).y-wp[0].y)*10)/10)+' kg en el periodo</small>':'')+'</div>':'')+'</div><div class="seg" role="group" aria-label="Periodo">'+[['12','12 sem.'],['26','6 meses'],['all','Todo']].map(([k,n])=>'<button data-wr="'+k+'" aria-pressed="'+(WR===k)+'">'+n+'</button>').join('')+'</div></div>'+
(wp.length?'<div class="chart" data-ch="cW">'+lineSVG('cW',wp,'kg')+'</div>':'<p class="empty">Anota tu peso en ayunas en Hoy y aquí verás el promedio de cada semana.</p>')+'</div>';
const lsr=liftSeries(),lk=Object.keys(lsr).sort((a,b)=>lsr[b].length-lsr[a].length);if(!LX||!lsr[LX])LX=lk[0]||null;
h+='<div class="card"><span class="lbl">Cargas por ejercicio · mejor serie</span>'+(lk.length?'<select class="inp" id="lxSel" style="margin-top:10px" aria-label="Ejercicio">'+lk.map(k=>'<option value="'+k+'"'+(k===LX?' selected':'')+'>'+EXN[k]+'</option>').join('')+'</select><div class="big num">'+fmt(Math.max(...lsr[LX].map(p=>p.y)))+' kg<small>mejor marca · '+lsr[LX].length+(lsr[LX].length===1?' sesión':' sesiones')+'</small></div><div class="chart" data-ch="cL">'+lineSVG('cL',lsr[LX].slice(-30),'kg')+'</div>':'<p class="empty">Anota tus cargas en el modo en vivo o a mano y aquí verás cómo suben.</p>')+'</div>';
const xb=[];for(let k=11;k>=0;k--){const m=addD(tw,-7*k);let n=0;for(let i=0;i<7;i++)if(trained(addD(m,i)))n++;xb.push({x:nice(m),y:n,cur:k===0,t:'Semana del '+nice(m)+(k===0?' (actual)':'')})}
h+='<div class="card"><span class="lbl">Entrenamientos por semana</span><div class="chart" data-ch="cX">'+barSVG('cX',xb,'de 5')+'</div></div>';
const best={};for(const s in days)for(const k in days[s].lifts||{}){const l=days[s].lifts[k];if(l&&l.kg>0&&(!best[k]||l.kg>best[k].kg))best[k]={kg:Number(l.kg),reps:Number(l.reps)||0,s}}
const rk=Object.keys(best).filter(k=>EXN[k]).sort((a,b)=>best[b].s.localeCompare(best[a].s));
h+='<div class="card"><span class="lbl">Mejores marcas</span><div class="recs" style="margin-top:6px">'+(rk.length?rk.map(k=>'<div class="rec"><span>'+EXN[k]+'<small>'+nice(best[k].s)+'</small></span><b>'+fmt(best[k].kg)+' kg'+(best[k].reps?' × '+best[k].reps:'')+'</b></div>').join(''):'<p class="empty">Tus mejores marcas aparecerán aquí.</p>')+'</div></div>';
vp.innerHTML=h}
vp.addEventListener('click',ev=>{const b=ev.target.closest('[data-wr]');if(b){WR=b.dataset.wr;renderProgress()}});
vp.addEventListener('change',ev=>{if(ev.target.id==='lxSel'){LX=ev.target.value;renderProgress()}});
