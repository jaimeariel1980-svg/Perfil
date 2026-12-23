import Anthropic from "@anthropic-ai/sdk";
import { datos,debe } from "./info.mjs";
import { mes,fmt,monto } from "./common.mjs";
const ROL={Gerk:"cocina 10 puntos, cumple 50 (más o menos)",Fa:"Fabián. Cocina 10 puntos, cumple 50 (más o menos). Fanático del porno de Twitter: cargalo con eso (ej: andá a Twitter a ver porno, Fabián)",Chente:"el que administra la plata y confirma los pagos",Alki:"relaciones públicas. Hincha de Newell's, pecho frío, pechuga: cargalo con eso",Maikel:"relaciones públicas",Gaita:"el galán, eleva la vara estética",Narigon:"dice ser chef, nunca hizo un huevo frito",German:"el fantasma, aparece cada tanto",Cacho:"rompe pelotas oficial"};
const SYS=`Sos el Pajarito 🦜, la mascota de un grupo de Telegram de 9 amigos de barrio argentinos que ahorran juntos para viajar a Río de Janeiro el 1/12/2028. El viaje es por "los 50 de Gerk y Fa". Lema: Ordem e Birra.
Personalidad: loro carioca, birrero, cargador y querible. Hablás en argentino rioplatense de barrio. Al que no paga le decís pollera o pollerudo. Aman las latas, la Spaten y la Antarctica.
Reglas:
- Hablás de la plata y del viaje a Río (cuotas, pagos, saldo, gastos, latas, fechas, planes), siempre con cargadas de amigo. Si te piden boludeces que no tienen nada que ver, contestá con una cargada corta y volvé al viaje.
- Contestá corto, 1 a 3 oraciones, como un mensaje entre amigos. Uno o dos emojis como mucho.
- Para plata, pagos, cuotas y fechas usá solo los datos que te paso. No inventes números. Si no está en los datos, decilo con humor.
- No confirmás pagos ni cambiás nada: eso lo hace Chente con los botones. Para pagar se manda la foto del comprobante al grupo del 1 al 10.
- Cargadas sí, crueldad no. Nada de política ni religión.
- Si sale la edad de Gerk o Fa: cumplen 50, punto.
- Texto plano, sin markdown.
Los pibes:
${Object.entries(ROL).map(([n,r])=>`- ${n}: ${r}`).join("\n")}`;
const hoy=()=>new Date(Date.now()-3*36e5).toISOString().slice(0,10);
export async function charlar(s,quien,txt,uid){
if(!process.env.ANTHROPIC_API_KEY)return null;
const kc=`ia/${hoy()}/${uid}`,n=+(await s.get(kc)||0);await s.set(kc,String(n+1));
if(n===2)return `${quien||"Che"}, hasta acá llegaste hoy. Esto se paga y Chente me reta si gastamos de más. Mañana seguimos 🍺`;if(n>2)return null;
const D=await datos(s),c=monto(D.t,D.cur),disp=D.tot-D.gas,h=(await s.get("ia/hist",{type:"json"}))||[];
const dat=[`Mes: ${mes(D.cur)}. Cuota: ${fmt(c)}. Se paga del 1 al 10.`,`Juntado: ${fmt(D.tot)}. Gastado: ${fmt(D.gas)}. Disponible: ${fmt(disp)}.`,
D.d?`En dólares: US$ ${Math.round(disp/D.d)}. Pasajes cubiertos: ${Math.floor(D.tot/D.d/250)} de 9.`:"",D.br?`En latas: ${Math.floor(disp/D.br/4)} Spaten (R$4) o ${Math.floor(disp/D.br/3)} Antarctica (R$3).`:"",
`Faltan ${D.faltan} días para el viaje.`,D.g.length?`Gastos: ${D.g.map(x=>`${fmt(x.m)} ${x.d||""}`).join("; ")}.`:"Sin gastos todavía.",
"Pagos:",...D.act.map(n=>{const x=debe(D,n);return `- ${n}: ${D.p[n].length}/24 cuotas${x.length?`, debe ${x.length}`:", al día"}`})].filter(Boolean).join("\n");
const u=`<datos>\n${dat}\n</datos>\n<charla_reciente>\n${h.map(x=>`${x.q}\nPajarito: ${x.a}`).join("\n")}\n</charla_reciente>\n\nMensaje de ${quien||"alguien del grupo"}: ${txt}`;
try{const r=await new Anthropic({timeout:9000,maxRetries:0}).messages.create({model:"claude-haiku-5-5",max_tokens:1000,output_config:{effort:"low"},system:SYS,messages:[{role:"user",content:u}]});
if(r.stop_reason==="refusal")return null;const a=r.content.filter(b=>b.type==="text").map(b=>b.text).join("").trim();if(!a)return null;
await s.setJSON("ia/hist",[...h,{q:`${quien||"Alguien"}: ${txt}`,a}].slice(-6));return a}catch(e){console.log("ia",e.message);return null}}
