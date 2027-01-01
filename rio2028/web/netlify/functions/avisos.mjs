import { N,S,tg,pagos,estados,mesIdx,dia,monto,tabla,ag,mes,fmt,racha,mesesPago,GRACIA,REVEAL,revelado } from "../lib/common.mjs";
import { pendientes } from "../lib/sorpresa.mjs";
const M1=n=>`Che, <b>${n}</b>, ¿y la cuota? La birra no se paga sola. Pollerudo nivel 1 🐔`;
const M2=n=>`<b>${n}</b>, van dos. Te queremos, sos de fierro, la pasamos bárbaro con vos. Pero no seas pollera, dale. Si pasa algo, hablá con Chente.`;
const M3=(n,x)=>`<b>${n}</b>: gracias por todo, de verdad. Te vamos a extrañar. ${x?"Lo que pusiste no se reintegra: queda para los pibes y brindamos por vos.":"Bueno, a tu plata no, porque nunca llegó."} Quedás afuera de Río 2028. Brindamos por vos en Copacabana. Con tu birra 🍺`;
const L="\n\n👉 https://algo-se-esta-cocinando.netlify.app";
const VIAJE=Date.parse("2028-12-01T03:00:00Z");
const pick=a=>a[Math.floor(Math.random()*a.length)];
const HYPE=[f=>`🦜 Viernes. Faltan <b>${f} días</b> para Copacabana. ¿Ya te imaginás la primera birra en la arena?`,f=>`🏖️ Faltan <b>${f} días</b>. Gaita ya está haciendo abdominales. Los demás, birra.`,f=>`🍺 ${f} días. Cada cuota es una birra menos acá y una más allá.`,f=>`🦜 Narigón prometió cocinar en Río. Faltan ${f} días para que no lo haga.`,f=>`☀️ ${f} días para Río. Acá hace frío, allá 35 grados y caipirinha.`,f=>`🦜 Alki y Maikel ya están ensayando portugués. "Obrigado" y poco más. Faltan ${f} días.`,f=>`📸 German, si leés esto: faltan ${f} días. Aparecé.`,f=>`🎶 Faltan ${f} días. Samba, playa y birra. Ordem e Birra.`];
export default async()=>{
const s=S(),chat=await s.get("cfg/chat");if(!chat||!process.env.TG_TOKEN)return;await pendientes(s);if(!(await revelado(s)))return;
const now=new Date(),cur=mesIdx(now),d=dia(now);if(cur<0||cur>23)return;
const send=text=>tg("sendMessage",{chat_id:chat,text,parse_mode:"HTML"});
const[p,e,pm,t]=await Promise.all([pagos(s),estados(s),mesesPago(s),tabla(s)]);const act=N.filter(n=>e[n]?.estado!=="afuera");
const deben=act.filter(n=>!p[n].includes(cur)),faltan=Math.ceil((VIAJE-Date.now())/864e5),dow=new Date(Date.now()-108e5).getUTCDay();
const tot=Object.values(p).flat().reduce((a,i)=>a+monto(t,i),0),dl=(await s.get("cfg/dolar",{type:"json"}))?.v,pas=dl?Math.floor(tot/dl/250):0,hito=+(await s.get("cfg/hito")||0);
if(pas>hito){await s.set("cfg/hito",String(pas));await send(`✈️✈️✈️ <b>¡OTRO PASAJE CUBIERTO!</b> Ya van <b>${pas} de 9</b>. El loro está emocionado. Un poco borracho, pero emocionado.${L}`)}
if([500,365,200,100,60,30,15,7,1].includes(faltan))await send(`🦜 <b>${faltan===1?"¡MAÑANA NOS VAMOS!":`¡Faltan ${faltan} días para Río!`}</b> 🇧🇷🍺${L}`);
else if(dow===5&&![1,8,11,13].includes(d))await send(pick(HYPE)(faltan)+L);
if(d===13)await send(`📊 <b>Cierre de ${mes(cur)}</b>: pagaron ${act.length-deben.length} de ${act.length}. Juntamos <b>${fmt(tot)}</b>${dl?` (~US$ ${Math.round(tot/dl).toLocaleString("es-AR")})`:""}. Faltan ${faltan} días para Río.${L}`);
if(d===1)await send(`🍺 ¡Bom dia, galera! Arrancó <b>${mes(cur)}</b>. Cuota <b>${fmt(monto(t,cur))}</b>${ag(cur)?" (x1,5: cobraron aguinaldo, no se hagan los giles)":""}. Del 1 al 10. Tiren el comprobante acá.${L}`);
if(d===8&&deben.length)await send(`⏰ Quedan 3 días. Todavía no pagaron: ${deben.join(", ")}. ${cur<GRACIA?"Igual tranqui: hasta abril tenés tiempo para pensarlo.":"Después del 10 sos pollerudo oficial."}${L}`);
if(d===25&&(cur%12===4||cur%12===10))await send(`🦜 Aviso: la cuota que viene es x1,5 (aguinaldo): ${fmt(monto(t,cur+1))}. No te lo gastes en pavadas.`);
if(d===11&&cur<GRACIA){const nada=act.filter(n=>!p[n].length);if(nada.length)await send(`🦜 ${nada.join(", ")}: todavía no se sumaron. Tranqui, tienen hasta ${cur===GRACIA-1?"este fin de mes":"abril"} para pensarlo. Después empezamos a romper las pelotas todos los meses 🍺`)}
if(d===11&&cur>=GRACIA)for(const n of act){const k=racha(pm[n],cur);if(!k)continue;
if(k>=3){await s.setJSON(n,{estado:"afuera",ts:Date.now(),baja:true});await send(M3(n,p[n].length))}else await send(k===2?M2(n):M1(n))}};
export const config={schedule:"0 15 * * *"};
