import { N,S,tg,pagos,estados,mesIdx,dia,monto,tabla,ag,mes,fmt,racha,mesesPago,GRACIA,REVEAL } from "../lib/common.mjs";
const M1=n=>`Che, <b>${n}</b>, ¿y la cuota? La birra no se paga sola. Pollerudo nivel 1 🐔`;
const M2=n=>`<b>${n}</b>, van dos. Te queremos, sos de fierro, la pasamos bárbaro con vos. Pero no seas pollera, dale. Si pasa algo, hablá con Chente.`;
const M3=(n,x)=>`<b>${n}</b>: gracias por todo, de verdad. Te vamos a extrañar. ${x?"Lo que pusiste no se reintegra: queda para los pibes y brindamos por vos.":"Bueno, a tu plata no, porque nunca llegó."} Quedás afuera de Río 2028. Brindamos por vos en Copacabana. Con tu birra 🍺`;
export default async()=>{
const s=S(),chat=await s.get("cfg/chat");if(!chat||!process.env.TG_TOKEN||Date.now()<REVEAL)return;
const now=new Date(),cur=mesIdx(now),d=dia(now);if(cur<0||cur>23)return;
const send=text=>tg("sendMessage",{chat_id:chat,text,parse_mode:"HTML"});
const[p,e,pm,t]=await Promise.all([pagos(s),estados(s),mesesPago(s),tabla(s)]);const act=N.filter(n=>e[n]?.estado!=="afuera");
const deben=act.filter(n=>!p[n].includes(cur));
if(d===1)await send(`🍺 ¡Bom dia, galera! Arrancó <b>${mes(cur)}</b>. Cuota <b>${fmt(monto(t,cur))}</b>${ag(cur)?" (x1,5: cobraron aguinaldo, no se hagan los giles)":""}. Del 1 al 10. Tiren el comprobante acá.`);
if(d===8&&deben.length)await send(`⏰ Quedan 3 días. Todavía no pagaron: ${deben.join(", ")}. ${cur<GRACIA?"Igual tranqui: hasta abril tenés tiempo para pensarlo.":"Después del 10 sos pollerudo oficial."}`);
if(d===25&&(cur%12===4||cur%12===10))await send(`🦜 Aviso: la cuota que viene es x1,5 (aguinaldo): ${fmt(monto(t,cur+1))}. No te lo gastes en pavadas.`);
if(d===11&&cur<GRACIA){const nada=act.filter(n=>!p[n].length);if(nada.length)await send(`🦜 ${nada.join(", ")}: todavía no se sumaron. Tranqui, tienen hasta ${cur===GRACIA-1?"este fin de mes":"abril"} para pensarlo. Después empezamos a romper las pelotas todos los meses 🍺`)}
if(d===11&&cur>=GRACIA)for(const n of act){const k=racha(pm[n],cur);if(!k)continue;
if(k>=3){await s.setJSON(n,{estado:"afuera",ts:Date.now(),baja:true});await send(M3(n,p[n].length))}else await send(k===2?M2(n):M1(n))}};
export const config={schedule:"0 15 * * *"};
