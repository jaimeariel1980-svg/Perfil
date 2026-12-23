import { tg,secreto,S } from "../lib/common.mjs";
export default async req=>{
if(!process.env.TG_TOKEN)return new Response("Falta TG_TOKEN en Netlify",{status:500});
if(new URL(req.url).searchParams.has("foto")){const g=await S().get("cfg/chat");if(!g)return new Response("El bot todavía no vio el grupo. Escribí algo en el grupo y probá de nuevo.");
const img=await(await fetch(new URL("/logo-grupo.png",req.url).href.replace("http://","https://"))).blob();const fd=new FormData();fd.append("chat_id",g);fd.append("photo",img,"logo.png");
const r=await(await fetch(`https://api.telegram.org/bot${process.env.TG_TOKEN}/setChatPhoto`,{method:"POST",body:fd})).json();
return new Response(r.ok?"🦜 Foto del grupo puesta.":"No pude: "+r.description,{headers:{"content-type":"text/plain; charset=utf-8"}})}
const s0=S();const url=new URL("/api/telegram",req.url).href.replace("http://","https://");
const w=await tg("setWebhook",{url,secret_token:secreto(),allowed_updates:["message","callback_query"]});
await tg("setMyName",{name:"El Pajarito 🦜"});
await tg("setMyShortDescription",{short_description:"Ordem e Birra. Tirá el comprobante, yo anoto. Río 2028."});
await tg("setMyDescription",{description:"🦜 Soy el Pajarito. Ordem e Birra.\n1. /soy TuNombre\n2. Del 1 al 10, foto del comprobante\n3. Chente confirma ✅\nNo seas pollera."});
await s0.delete("cfg/bot");
await tg("setMyCommands",{commands:[{command:"soy",description:"Decí quién sos: /soy Nombre"},{command:"estado",description:"Quién pagó este mes"},{command:"ayuda",description:"Cómo funciona"},{command:"tesorero",description:"Solo Chente, una vez"},{command:"cuota",description:"Solo Chente: cambiar la cuota"}]});
return new Response(w.ok?"🦜 El Pajarito está conectado. Ya podés usarlo en el grupo.":"Error: "+JSON.stringify(w),{headers:{"content-type":"text/plain; charset=utf-8"}})};
export const config={path:"/api/setup"};
