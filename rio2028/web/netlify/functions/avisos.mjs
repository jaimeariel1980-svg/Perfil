import { N,S,tg,pagos,estados,mesIdx,dia,monto,mes,fmt,racha,REVEAL } from "../lib/common.mjs";
const M1=n=>`Che, <b>${n}</b>, ¿y la cuota? La birra no se paga sola. Pollerudo nivel 1 🐔`;
const M2=n=>`<b>${n}</b>, van dos. Te queremos, sos de fierro, la pasamos bárbaro con vos. Pero la patrona no viaja en tu lugar. Si pasa algo, hablá con Chente.`;
const M3=n=>`<b>${n}</b>: gracias por todo, de verdad. Te vamos a extrañar. Bueno, a tu plata no, porque nunca llegó. Quedás afuera de Río 2028. Brindamos por vos en Copacabana. Con tu birra 🍺`;
export default async()=>{
const s=S(),chat=await s.get("cfg/chat");if(!chat||!process.env.TG_TOKEN||Date.now()<REVEAL)return;
const now=new Date(),cur=mesIdx(now),d=dia(now);if(cur<0||cur>23)return;
const send=text=>tg("sendMessage",{chat_id:chat,text,parse_mode:"HTML"});
const[p,e]=await Promise.all([pagos(s),estados(s)]);const act=N.filter(n=>e[n]?.estado!=="afuera");
const deben=act.filter(n=>!p[n].includes(cur));
if(d===1)await send(`🍺 ¡Bom dia, galera! Arrancó <b>${mes(cur)}</b>. Cuota <b>${fmt(monto(cur))}</b>${monto(cur)>40000?" (DOBLE: cobraron aguinaldo, no se hagan los giles)":""}. Del 1 al 10. Tiren el comprobante acá.`);
if(d===8&&deben.length)await send(`⏰ Quedan 3 días. Todavía no pagaron: ${deben.join(", ")}. Después del 10 sos pollerudo oficial.`);
if(d===25&&(cur%12===4||cur%12===10))await send(`🦜 Aviso: la cuota que viene es DOBLE (aguinaldo). ${fmt(monto(cur+1))}. Que no se lo gaste la patrona.`);
if(d===11)for(const n of act){const k=racha(p[n],cur);if(!k)continue;
if(k>=3){await s.setJSON(n,{estado:"afuera",ts:Date.now(),baja:true});await send(M3(n))}else await send(k===2?M2(n):M1(n))}};
export const config={schedule:"0 15 * * *"};
