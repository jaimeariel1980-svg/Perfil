(()=>{const $=i=>document.getElementById(i),f=n=>'$'+Math.round(n).toLocaleString('es-AR'),INI=new Date(2027,0,1),FIN=new Date(2028,11,1),N=9;
const u=i=>i%12==5||i%12==11?1.5:1,U=a=>{let t=0;for(let i=0;i<a;i++)t+=u(i);return t};
async function go(){try{const j=await(await fetch('/api/banda',{cache:'no-store'})).json(),c=j.cuota||30000,tot=j.total||0,dl=j.usd||0,meta=N*c*U(24);
const n=new Date(),mi=Math.max(0,Math.min(24,(n.getFullYear()-2027)*12+n.getMonth()+1)),esp=N*c*U(mi),p=Math.min(1,tot/meta),pe=Math.min(1,esp/meta),dias=Math.max(0,Math.ceil((FIN-n)/864e5));
$('tJ').textContent=f(tot);$('tJu').textContent=dl?`≈ US$ ${Math.round(tot/dl).toLocaleString('es-AR')}`:'';
$('tF').textContent=f(Math.max(0,meta-tot));$('tFm').textContent=`de ${f(meta)}${dl?` (US$ ${Math.round(meta/dl).toLocaleString('es-AR')})`:''}`;$('tD').textContent=dias.toLocaleString('es-AR');
const rt=$('rt'),L=rt.getTotalLength(),pt=x=>rt.getPointAtLength(Math.max(1,Math.min(L-1,x*L))),P=pt(p),Q=pt(Math.min(1,p+.01)),ang=Math.atan2(Q.y-P.y,Q.x-P.x)*180/Math.PI,G=pt(pe);
$('avi').setAttribute('transform',`translate(${P.x},${P.y}) rotate(${ang+45})`);$('ghost').setAttribute('transform',`translate(${G.x},${G.y})`);
$('rtOk').setAttribute('stroke-dasharray',`${p*L} ${L}`);$('bar').style.width=(p*100)+'%';
const km=Math.round(1950*p);$('pct').textContent=`${(p*100).toLocaleString('es-AR',{maximumFractionDigits:1})}% del viaje pago · ${km.toLocaleString('es-AR')} de 1.950 km`;
$('rTx').textContent=p>=pe?'Vamos al día. Vamoooo! 🍺':`Para estar al día nos faltan ${f(esp-tot)} este mes`;}catch(e){}}
go();setInterval(go,60000)})();
