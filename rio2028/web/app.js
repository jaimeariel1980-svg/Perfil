{
const T=new Date(2027,0,1,0,0,0),$=s=>document.getElementById(s),pad=n=>String(n).padStart(2,'0');
const G=[['Gerk','Cocina 10 puntos. Cumple 50, más o menos'],['Fa','Cocina 10 puntos. Cumple 50, más o menos'],['Chente','El que administra'],['Alki','Relaciones públicas'],['Maikel','Relaciones públicas'],['Gaita','El galán. Eleva la vara estética'],['Narigon','Dice ser chef. Nunca hizo un huevo frito'],['German','El fantasma. Aparece cada tanto'],['Cacho','Rompe pelotas oficial']];
const F=['¡Bora, galera!','Del 1 al 10 se paga. Sin excusas.','Pollerudo el que no paga.','Birra que no se paga acá, no se toma allá.','Cacho, ya sé que vas a romper las pelotas.','Gerk y Fa: la cocina es suya, la cuota también.','¡Feliz 50, Gerk! ¡Feliz 50, Fa! Bueno, más o menos.','Chente anota todo. Todo.','German, si leés esto: aparecé, aunque sea para pagar.','Narigón: chef de palabra. Huevos fritos, cero.','Gaita sube la vara. El resto la baja.','Alki y Maikel: relaciones públicas en Copacabana.','En Brasil no se prende fuego. Se toma birra.','Copacabana nos espera.','Ordem e Birra.'];
const CULPA=[['🍺','¿Te bajás? ¿En serio? La birra en Copacabana está a 2 grados.','No, perdón. ME QUEDO','Sí, me bajo'],['🏖️','Vas a ver las fotos de la playa desde el sillón. Mirando Netflix. Muy pollera.','Bueno, ME QUEDO','Sí, igual me bajo'],['🐔','Última chance. Si apretás, te ganás la pollera oficial para siempre. Queda en la página.','ME QUEDO, CARAJO','Acepto la pollera']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let st={},pg={},tot=0,gas=0,usd=0,brl=0,REV=false,fi=0,last={},huidas={};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pop=el=>{el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')};
const say=t=>{$('bub').textContent=t;pop($('bub'))};
let mt;const mini=t=>{$('mbub').textContent=t;$('mini').classList.add('on');pop($('mbub'));clearTimeout(mt);mt=setTimeout(()=>$('mini').classList.remove('on'),4500)};
$('mloro').innerHTML=$('loro').outerHTML.replace('id="loro"','').replace(/id="(\w+)"/g,'id="$1_m"').replace(/url\(#(\w+)\)/g,'url(#$1_m)');

let ac;const audio=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();return ac}catch(e){return null}};
function pssst(){const a=audio();if(!a)return;const n=a.sampleRate*.7,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=a.createBufferSource(),f=a.createBiquadFilter();f.type='highpass';f.frequency.value=2500;s.buffer=b;s.connect(f).connect(a.destination);s.start()}
function trombon(){const a=audio();if(!a)return;[392,370,349,330].forEach((fr,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.45,l=i==3?1.2:.4;o.type='sawtooth';o.frequency.setValueAtTime(fr,t);if(i==3){const v=a.createOscillator(),vg=a.createGain();v.frequency.value=6;vg.gain.value=8;v.connect(vg).connect(o.frequency);v.start(t);v.stop(t+l)}g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g).connect(a.destination);o.start(t);o.stop(t+l)})}

const lata=(e)=>{const full=e=='adentro';return`<svg class="can" viewBox="-14 -10 108 160" aria-hidden="true"><defs><clipPath id="cc"><rect x="10" y="14" width="60" height="118" rx="10"/></clipPath><linearGradient id="bb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#e08a00"/></linearGradient></defs>
<g clip-path="url(#cc)"><rect x="0" y="0" width="80" height="140" fill="#d6dde6"/>${full?'<rect x="0" y="22" width="80" height="120" fill="url(#bb)"/><g fill="#fff6c9"><circle cx="30" cy="110" r="3"/><circle cx="50" cy="80" r="3"/><circle cx="38" cy="50" r="2"/></g>':''}<rect x="16" y="20" width="7" height="104" rx="3" fill="#fff" opacity=".45"/></g>
<rect x="10" y="14" width="60" height="118" rx="10" fill="none" stroke="#10202e" stroke-width="5"/>
${full?'<path d="M4 18 q4 -22 20 -14 q8 -16 22 -6 q14 -10 22 6 q10 0 8 14 Z" fill="#fff" stroke="#10202e" stroke-width="3"/>':'<ellipse cx="40" cy="14" rx="28" ry="7" fill="#b9c3cf" stroke="#10202e" stroke-width="4"/><rect x="34" y="8" width="12" height="6" rx="2" fill="#10202e"/>'}
${e=='afuera'?'<path d="M8 92 H72 L90 136 H-10Z" fill="#ff5fa8" stroke="#10202e" stroke-width="3"/><path d="M24 92 L14 136 M40 92 V136 M56 92 L66 136" stroke="#c2185b" stroke-width="3"/><circle cx="20" cy="110" r="3" fill="#fff"/><circle cx="58" cy="118" r="3" fill="#fff"/><circle cx="38" cy="126" r="3" fill="#fff"/>':''}
${!e?'<text x="40" y="84" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="40" fill="#10202e">?</text>':''}</svg>`};

const PAS=250,VIAJE=new Date('2028-12-01T00:00:00-03:00');
const AV='M30 4c3 0 4 4 4 8v12l20 12v6l-20-6v10l6 5v4l-10-3-10 3v-4l6-5V36l-20 6v-6l20-12V12c0-4 1-8 4-8z';
const avion=(f,k)=>`<svg viewBox="0 0 60 60" aria-hidden="true"><defs><clipPath id="av${k}"><rect x="0" y="${60-60*f}" width="60" height="60"/></clipPath></defs><path d="${AV}" fill="#ffffff22" stroke="#fff" stroke-width="2"/><path clip-path="url(#av${k})" d="${AV}" fill="#ffdf00"/></svg>`;
function viaje(){$('vDias').textContent=Math.max(0,Math.ceil((VIAJE-new Date())/864e5)).toLocaleString('es-AR');
const u=usd?tot/usd:0,c=u/PAS;$('avs').innerHTML=Array.from({length:9},(_,k)=>avion(Math.max(0,Math.min(1,c-k)),k)).join('');
$('usd').innerHTML=`Pasajes cubiertos: <b>${Math.floor(c)} de 9</b>${usd?`<br>USD ${Math.round(u).toLocaleString('es-AR')} de USD ${(PAS*9).toLocaleString('es-AR')}<small>Pasaje promedio USD ${PAS} · dólar blue $${Math.round(usd).toLocaleString('es-AR')}</small>`:''}${brl?`<br>🥫 <b>${Math.floor((tot-gas)/brl/4).toLocaleString('es-AR')} latas de Spaten</b> o ${Math.floor((tot-gas)/brl/3).toLocaleString('es-AR')} de Antarctica<small>Spaten R$4 · Antarctica R$3 · real $${Math.round(brl).toLocaleString('es-AR')}</small>`:''}`}
function render(){viaje();
let i=0,o=0;
$('lista').innerHTML=G.map(([n,r],k)=>{const e=st[n]?.estado||'';e=='adentro'&&i++;e=='afuera'&&o++;
return`<div class="card ${e}" data-k="${k}">${e?`<div class="stamp">${e=='adentro'?'ADENTRO':'POLLERUDO'}</div>`:''}${lata(e)}<div class="nom">${esc(n)}</div><div class="rol">${e=='afuera'?'se bajó':esc(r)}</div>${(pg[n]||[]).length?`<div class="rol" style="color:#fff">🍺 ${(pg[n]||[]).length}/24 cuotas</div>`:''}
<div class="btns">${e=='adentro'?'<button class="si" data-a="cheers">¡Salud!</button><button class="no" data-a="bajo">me bajo</button>':e=='afuera'?'<button class="si" data-a="adentro">Me arrepentí, ME SUBO</button>':'<button class="si" data-a="adentro">ME SUBO</button><button class="no" data-a="bajo">me bajo</button>'}</div></div>`}).join('');
$('cIn').textContent=`${i}/9 adentro`;$('cTot').textContent=`$${(tot-gas).toLocaleString('es-AR')} en la vaquita`;$('cOut').textContent=`${o} pollerudo${o==1?'':'s'}`;}

async function cargar(){try{const r=await fetch('/api/banda',{cache:'no-store'});if(r.ok){const j=await r.json();st=j.e||{};pg=j.p||{};tot=j.total||0;gas=j.gastado||0;usd=j.usd||0;brl=j.brl||0;REV=!!j.rev;$('reset').hidden=REV;if(!REV)localStorage.removeItem('rev');if(j.bot){$('pjLink').href='https://t.me/'+j.bot;$('pjLink').hidden=false}if(j.cuota)$('kCuota').textContent='$'+j.cuota.toLocaleString('es-AR');render()}}catch(e){}}
async function guardar(n,estado){st[n]={estado,ts:Date.now()};render();try{const r=await fetch('/api/banda',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nombre:n,estado})});if(!r.ok)throw 0;const j=await r.json();st=j.e||{};pg=j.p||{};tot=j.total||0;render()}catch(e){mini('Se cortó la señal. Probá de nuevo.')}}

function boom(x,y,n=26){if(reduce)return;const C=['#ffdf00','#fff','#002776','#ff5fa8','#00c853'];for(let i=0;i<n;i++){const e=document.createElement('i');e.className='boom';e.style.cssText=`left:${x}px;top:${y}px;background:${C[i%5]};--x:${Math.random()*360-180}px;--y2:${Math.random()*-300+60}px`;document.body.appendChild(e);setTimeout(()=>e.remove(),950)}}
const can=()=>'<svg width="54" height="90" viewBox="0 0 80 140"><rect x="10" y="14" width="60" height="118" rx="10" fill="#d6dde6" stroke="#10202e" stroke-width="5"/><rect x="10" y="48" width="60" height="46" fill="#002776"/><path d="M40 56 L58 71 L40 86 L22 71Z" fill="#ffdf00"/><ellipse cx="40" cy="14" rx="28" ry="7" fill="#b9c3cf" stroke="#10202e" stroke-width="4"/><rect x="18" y="20" width="7" height="100" rx="3" fill="#fff" opacity=".5"/></svg>';
function drop(){if(reduce)return;const e=document.createElement('div');e.className='fall';e.innerHTML=can();e.style.left=Math.random()*96+'vw';e.style.setProperty('--r',(Math.random()*720-360)+'deg');e.style.animationDuration=(4+Math.random()*4)+'s';e.style.transform='scale('+(.6+Math.random()*.7)+')';document.body.appendChild(e);setTimeout(()=>e.remove(),9000)}

function culpa(n,paso,btn){const [em,txt,si,no]=CULPA[paso];$('box').innerHTML=`<div class="em">${em}</div><p>${esc(n)}: ${txt}</p><button class="si" id="dSi">${si}</button><br><button class="no" id="dNo">${no}</button>`;$('dlg').classList.add('on');$('dSi').focus();
$('dSi').onclick=()=>{huidas[n]=0;btn.style.transform='';$('dlg').classList.remove('on');pssst();const r=btn.getBoundingClientRect();boom(r.left+r.width/2,r.top);mini(`¡Eso, ${n}! Sabía que no eras pollerudo.`)};
$('dNo').onclick=e=>{const d=e.currentTarget;if(!d.dataset.h){d.dataset.h=1;d.style.cssText=`position:relative;transition:transform .2s;transform:translate(${Math.random()*140-70}px,${Math.random()*40}px) rotate(${Math.random()*40-20}deg) scale(${.85-paso*.15})`;return}if(paso<2)return culpa(n,paso+1,btn);huidas[n]=0;$('dlg').classList.remove('on');guardar(n,'afuera');trombon();mini(`${n} se bajó. POLLERUDO OFICIAL. Que lo sepa todo el grupo.`)}}

const HUYE=['¡Ey! ¿A dónde vas?','No te escapes, che.','Ese botón tiene miedo de vos.','Ni el botón quiere que te bajes.','Bueno, dale. Si tanto insistís…'];
const salta=(b,k)=>{b.style.transition='transform .18s';b.style.transform=`translate(${Math.random()*160-80}px,${Math.random()*-90-20}px) rotate(${Math.random()*50-25}deg) scale(${Math.max(.55,1-k*.1)})`};
const huye=(b,n)=>{const k=huidas[n]=(huidas[n]||0)+1;if(k>=HUYE.length){b.style.transform='';mini(HUYE[HUYE.length-1]);return false}salta(b,k);mini(HUYE[k-1]);return true};
$('lista').addEventListener('pointerover',e=>{const b=e.target.closest('[data-a=bajo]');if(b&&e.pointerType=='mouse')huye(b,G[+b.closest('.card').dataset.k][0])});
$('lista').addEventListener('click',e=>{const b=e.target.closest('button');if(!b){const c=e.target.closest('.card');if(c){mini(pick(P[G[+c.dataset.k][0]]));pssst()}return}const n=G[+b.closest('.card').dataset.k][0],a=b.dataset.a,r=b.getBoundingClientRect();
if(a=='adentro'){guardar(n,'adentro');pssst();boom(r.left+r.width/2,r.top,40);for(let i=0;i<6;i++)setTimeout(drop,i*100);mini(`¡${n} ADENTRO! Esa lata ya es tuya.`)}
else if(a=='cheers'){pssst();boom(r.left+r.width/2,r.top);mini(pick(P[n]||[`¡Salud, ${n}!`]))}
else if(a=='bajo'){if(!huye(b,n))culpa(n,0,b)}});
$('dlg').addEventListener('keydown',e=>{if(e.key=='Escape')$('dlg').classList.remove('on')});

function objetivo(n){if(n<T)return[T,'PRIMERA CUOTA EN'];const y=n.getFullYear(),m=n.getMonth();return n.getDate()<=10?[new Date(y,m,11),'CIERRA EL PAGO EN']:[new Date(y,m+1,1),'PRÓXIMA CUOTA EN']}
function tick(){const now=new Date(),[t,tit]=objetivo(now);if($('tit').textContent!==tit)$('tit').textContent=tit;let r=Math.max(0,t-now);const v={d:Math.floor(r/864e5),h:Math.floor(r/36e5)%24,m:Math.floor(r/6e4)%60,s:Math.floor(r/1e3)%60};
for(const k in v){const x=k=='d'?String(v[k]):pad(v[k]);if(last[k]!==x){$(k).textContent=x;pop($(k));last[k]=x}}
const h=$('hoy');if(now<T){h.textContent='ARRANCA EL 1/1';h.style.left='6%'}else{const d=now.getDate();h.textContent='HOY '+d;h.style.left=Math.min(97,(d-.5)/31*100)+'%'}}
$('tk').innerHTML=F.map(f=>esc(f)+'<i>★</i>').join('').repeat(2);
$('loro').addEventListener('click',e=>{fi++;say(F[fi%F.length]);pssst();boom(e.clientX,e.clientY);for(let i=0;i<4;i++)setTimeout(drop,i*120)});
$('mbtn').addEventListener('click',e=>{e.stopPropagation();const on=$('menu').classList.toggle('on');$('mbtn').setAttribute('aria-expanded',on)});document.addEventListener('click',e=>{if(!e.target.closest('.menu'))$('menu').classList.remove('on')});
render();cargar();setInterval(cargar,20000);
const P={Gerk:['Gerk, ¿50? Mirá que el loro sabe contar.','Gerk, la cocina es tuya. La cuota también.','Gerk, en Río cocinás vos. Ya está decidido.'],Fa:['Fa, capitán gourmet. En Río el condimento lo ponés vos.','Fa, diez puntos en la cocina. Y en la cuota también.','Fa, en Río te esperan los coraçãozinhos. Corazón de pollo a lo brasilero 🍢'],Chente:['Chente anota todo. Hasta esto.','Con Chente no se jode.','Chente, el único que sabe dónde está la plata.'],Alki:['Alki, relaciones públicas. Muy públicas.','Alki, en Brasil no hay fuego. Relajá.','Alki, Copacabana te conoce de nombre.'],Maikel:['Maikel, el otro de relaciones públicas.','Maikel, practicá el portugués: obrigado.','Maikel, Ipanema no está lista.'],Gaita:['Gaita, el galán. Hace sombra.','Gaita sube la vara. Los demás, a la playa con remera.','Gaita, llevá protector. Por la cara.'],Narigon:['Narigón: chef de palabra. Huevos fritos, cero.','Narigón, ¿hoy cocinás? Mentira.','Narigón, el Gordon Ramsay del delivery.'],German:['¿German? ¿Alguien lo vio?','German apareció. Saquen foto.','German, aparecé aunque sea para pagar.'],Cacho:['Cacho, ya sé que vas a romper las pelotas.','Cacho, no protestes. Pagá.','Cacho tiene una queja. Siempre.']};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const dhoy=+new Date().toLocaleString('en-US',{timeZone:'America/Argentina/Buenos_Aires',day:'numeric'});
const SEC={viaje:['Mirá cómo se llenan los aviones.','Cada lata cuenta. Cada día también.'],reglas:dhoy<=10?['Estamos en fecha. Pagá y quedate tranquilo.',dhoy==10?"Hoy es el último día. Tic, tac.":`Hoy es ${dhoy}. Te quedan ${10-dhoy} días. Tic, tac.`]:['Ya pasó el 10. Si no pagaste… pollerudo.','Fuera de fecha. El loro anota.'],pj:['Ese soy yo. Hablame por Telegram.','Tirame el comprobante. Yo me encargo.'],banda:['A ver… ¿quién se sube?','Tocá tu lata. Dale.']};
const vio={};
const io=new IntersectionObserver(es=>es.forEach(e=>{const k=e.target.dataset.sec;if(e.isIntersecting&&!vio[k]){vio[k]=1;setTimeout(()=>mini(pick(SEC[k])),600)}}),{threshold:[0,.4],rootMargin:"0px 0px -40% 0px"});
[['viaje','.viaje'],['reglas','.reglas'],['pj','#pj'],['banda','#banda']].forEach(([k,q])=>{const el=document.querySelector(q);if(el){el.dataset.sec=k;io.observe(el)}});
let quieto;const despierta=()=>{clearTimeout(quieto);quieto=setTimeout(()=>{if(!$('dlg').classList.contains('on'))mini(pick(['¿Te dormiste?','Che… ¿seguís ahí?','Mientras pensás, yo me tomo otra.',...F]));despierta()},25000)};
['pointerdown','scroll','keydown'].forEach(t=>addEventListener(t,despierta,{passive:true}));despierta();
$('mini').addEventListener('click',()=>{fi++;mini(F[fi%F.length]);pssst()});
setInterval(tick,250);tick();setInterval(drop,1100);const hero=document.querySelector('.hero');if(!reduce)for(let i=0;i<26;i++){const e=document.createElement('i');e.className='bb';const z=6+Math.random()*18;e.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;animation-duration:${6+Math.random()*8}s;animation-delay:${-Math.random()*12}s`;hero.appendChild(e)}setInterval(()=>{fi++;say(F[fi%F.length])},4000);

const REVEAL=new Date('2027-01-01T03:01:00Z');
{const tz=$('teaser');let lt={};
const tz2=()=>{const r=REVEAL-new Date();if(r<=0){if(!REV){tz.querySelector('p').textContent='Faltan pibes. Con 5 arrancamos.';setTimeout(tz2,1000);return}localStorage.rev='1';if(tz.classList.contains('on')){tz.classList.add('bye');boom(innerWidth/2,innerHeight/2,60);for(let i=0;i<10;i++)setTimeout(drop,i*90);setTimeout(()=>{tz.classList.remove('on','bye');document.documentElement.classList.remove('pre');document.title='RÍO 2028 · Los 50 de Gerk y/o Fa'},1300);say('¡ORDEM E BIRRA! Arrancó la primera cuota.')}return}
const v={th:Math.floor(r/36e5),tm:Math.floor(r/6e4)%60,ts:Math.floor(r/1e3)%60};for(const k in v){const x=pad(v[k]);if(lt[k]!==x){$(k).textContent=x;pop($(k));lt[k]=x}}setTimeout(tz2,250)};
if(document.documentElement.classList.contains('pre')){tz.classList.add('on');tz2()}}
{$('reset').onclick=async e=>{e.preventDefault();if(!confirm('¿Borrar todas las pruebas? Todos vuelven a cero.'))return;
try{const r=await fetch('/api/banda',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({reset:true})});if(!r.ok)throw 0;await cargar();render();mini('Listo. Borrón y cuenta nueva 🍺')}catch(e){mini('No se pudo. Probá de nuevo.')}}}
if(!document.documentElement.classList.contains('pre'))document.title='RÍO 2028 · Los 50 de Gerk y/o Fa';
}
