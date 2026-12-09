import { tg,secreto } from "../lib/common.mjs";
export default async req=>{
if(!process.env.TG_TOKEN)return new Response("Falta TG_TOKEN en Netlify",{status:500});
const url=new URL("/api/telegram",req.url).href.replace("http://","https://");
const w=await tg("setWebhook",{url,secret_token:secreto(),allowed_updates:["message","callback_query"]});
await tg("setMyCommands",{commands:[{command:"soy",description:"Decí quién sos: /soy Nombre"},{command:"estado",description:"Quién pagó este mes"},{command:"ayuda",description:"Cómo funciona"},{command:"tesorero",description:"Solo Chente, una vez"},{command:"cuota",description:"Solo Chente: cambiar la cuota"}]});
return new Response(w.ok?"🦜 Bot conectado. Ya podés usarlo en el grupo.":"Error: "+JSON.stringify(w),{headers:{"content-type":"text/plain; charset=utf-8"}})};
export const config={path:"/api/setup"};
