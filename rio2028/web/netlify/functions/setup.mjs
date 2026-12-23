import { tg,secreto,S } from "../lib/common.mjs";
import { misterio,revelar,perfil,enMisterio } from "../lib/sorpresa.mjs";
export default async req=>{
if(!process.env.TG_TOKEN)return new Response("Falta TG_TOKEN en Netlify",{status:500});
const q=new URL(req.url).searchParams,tx=t=>new Response(t,{headers:{"content-type":"text/plain; charset=utf-8"}});
if(q.has("ia")){try{const{default:A}=await import("@anthropic-ai/sdk");const r=await new A({maxRetries:0,timeout:15000}).messages.create({model:"claude-haiku-5-5",max_tokens:300,messages:[{role:"user",content:"Sos un loro argentino de Rosario Central. Saludá al grupo en una oración."}]});return tx("OK: "+r.content.filter(b=>b.type==="text").map(b=>b.text).join(""))}catch(e){return tx("ERROR "+(e.status||"")+": "+String(e.message).slice(0,200))}}
if(q.has("invitar")){const g=await S().get("cfg/chat");if(!g)return tx("El bot todavía no vio el grupo.");const r=await tg("createChatInviteLink",{chat_id:g,name:"Pajarito"});return tx(r.ok?r.result.invite_link:"No pude: "+r.description)}
if(q.has("misterio"))return tx(await misterio());
if(q.has("revelar")){await revelar();return tx("🦜 Logo y nombre puestos.")}
const s0=S();const url=new URL("/api/telegram",req.url).href.replace("http://","https://");
const w=await tg("setWebhook",{url,secret_token:secreto(),allowed_updates:["message","callback_query"]});
await tg("setMyName",{name:"El Pajarito 🦜"});
await perfil(enMisterio());
await s0.delete("cfg/bot");
await tg("setMyCommands",{commands:[{command:"soy",description:"Decí quién sos: /soy Nombre"},{command:"estado",description:"Quién pagó este mes"},{command:"saldo",description:"Cuánta plata hay"},{command:"yo",description:"Cuánto llevás vos"},{command:"gastos",description:"En qué se gastó"},{command:"ayuda",description:"Cómo funciona"},{command:"tesorero",description:"Solo Chente, una vez"},{command:"cuota",description:"Solo Chente: cambiar la cuota"}]});
return new Response(w.ok?"🦜 El Pajarito está conectado. Ya podés usarlo en el grupo.":"Error: "+JSON.stringify(w),{headers:{"content-type":"text/plain; charset=utf-8"}})};
export const config={path:"/api/setup"};
