import { N,pagos,estados,tabla,monto,mesIdx,mes,fmt,dia,DOL,REAL } from "./common.mjs";
const U="https://algo-se-esta-cocinando.netlify.app",VIAJE=Date.parse("2028-12-01T03:00:00Z");
export async function gastos(s){const{blobs}=await s.list({prefix:"g/"});return(await Promise.all(blobs.map(b=>s.get(b.key,{type:"json"})))).filter(Boolean).sort((a,b)=>a.ts-b.ts)}
export async function datos(s){const cur=Math.max(0,Math.min(23,mesIdx()));const[p,e,t,g,d,br]=await Promise.all([pagos(s),estados(s),tabla(s),gastos(s),DOL(s),REAL(s)]);
const act=N.filter(n=>e[n]?.estado!=="afuera"),tot=Object.values(p).flat().reduce((a,i)=>a+monto(t,i),0),gas=g.reduce((a,x)=>a+x.m,0);
return{cur,p,e,t,g,act,tot,gas,d,br,faltan:Math.ceil((VIAJE-Date.now())/864e5)}}
export const debe=(D,n)=>[...Array(D.cur+1).keys()].filter(i=>!D.p[n].includes(i));
export async function responder(s,k,yo){const D=await datos(s),c=monto(D.t,D.cur);
if(k==="estado"){const L=D.act.map(n=>{const x=debe(D,n),nu=!D.e[n]&&!D.p[n].length;return[nu?2:x.length?1:0,nu?`🤔 ${n} · todavía no se sumó`:`${x.length?"🐔":"✅"} ${n} · ${D.p[n].length}/24${x.length?` (debe ${x.length})`:""}`]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const fuera=N.filter(n=>!D.act.includes(n));return `🦜 <b>${mes(D.cur)}</b> · cuota ${fmt(c)}\n\n${L.join("\n")}${fuera.length?`\n\n🚪 Afuera: ${fuera.join(", ")}`:""}\n\n👉 ${U}`}
if(k==="saldo"){const pas=D.d?Math.floor(D.tot/D.d/250):null;return `🍺 <b>La vaquita</b>\n\nJuntado: <b>${fmt(D.tot)}</b>${D.gas?`\nGastado: ${fmt(D.gas)}\nDisponible: <b>${fmt(D.tot-D.gas)}</b>`:""}${D.d?`\nEn dólares: ~US$ ${Math.round((D.tot-D.gas)/D.d).toLocaleString("es-AR")} (blue ${fmt(D.d)})\n✈️ Pasajes cubiertos: <b>${pas} de 9</b>`:""}${D.br?`\n🥫 En latas: <b>${Math.floor((D.tot-D.gas)/D.br/4).toLocaleString("es-AR")} Spaten</b> o ${Math.floor((D.tot-D.gas)/D.br/3).toLocaleString("es-AR")} Antarctica`:""}\n\n👉 ${U}`}
if(k==="gastos"){if(!D.g.length)return"🦜 Todavía no gastamos nada. Todo ahorro, campeones.";
return `🧾 <b>Gastos</b>\n\n${D.g.map(x=>`• ${fmt(x.m)} · ${x.d||"sin detalle"}`).join("\n")}\n\nTotal: <b>${fmt(D.gas)}</b> · Disponible: <b>${fmt(D.tot-D.gas)}</b>`}
if(k==="yo"){if(!yo)return"🦜 ¿Y vos quién sos? Escribí <b>soy</b> y tu nombre.";const x=debe(D,yo);
return `🦜 <b>${yo}</b>: llevás <b>${D.p[yo].length}/24</b> cuotas.\n${x.length?`Debés: ${x.map(mes).join(", ")} (${fmt(x.reduce((a,i)=>a+monto(D.t,i),0))}). No seas pollera 🐔`:"Estás al día. Ídolo 🍺"}`}
if(k==="cuota"){const dd=dia();return `🦜 Cuota de ${mes(D.cur)}: <b>${fmt(c)}</b>. Se paga del 1 al 10, por transferencia desde tu app al alias <b>riosabor2028</b> (cuenta exclusiva del viaje).${dd<=10?` ${dd===10?"Hoy es el último día.":`Te quedan ${10-dd} días.`}`:" Ya pasó el 10, pollerudo."}\nDespués tirá la foto del comprobante acá en el grupo 📸`}
if(k==="viaje")return `✈️ Faltan <b>${D.faltan} días</b> para Río. 1/12/2028. Copacabana nos espera 🇧🇷🍺`;
return null}
export function intent(t){t=t.toLowerCase();
if(/gast/.test(t))return"gastos";
if(/(cu[aá]nto|que|qué).*(debo|llevo|pagu[eé])|mis cuotas|estoy al d[ií]a|^\/?yo$/.test(t))return"yo";
if(/qui[eé]n(es)?.*(pag|falt|deb)|pagaron|faltan pagar|deben|^\/?estado$/.test(t))return"estado";
if(/saldo|vaquita|cu[aá]nt[oa]s?.*(hay|tenemos|juntamos|juntado|plata|guita|llevamos)|pasajes?/.test(t))return"saldo";
if(/comprobante|alias|cvu|cbu|c[oó]mo (pago|transfiero|se paga)|d[oó]nde (pago|transfiero)|cu[aá]ndo.*(pag|vence)|hasta cu[aá]ndo|cu[aá]nto es la cuota|^\/?cuota$/.test(t))return"cuota";
if(/cu[aá]nto.{0,12}falta|d[ií]as.*(r[ií]o|viaje)|cu[aá]ndo (nos vamos|viajamos)|^\/?viaje$/.test(t))return"viaje";
return null}
