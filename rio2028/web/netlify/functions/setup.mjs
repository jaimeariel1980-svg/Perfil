import { tg,secreto,S,miembros,grupo } from "../lib/common.mjs";
import { misterio,revelar,perfil,enMisterio,ya } from "../lib/sorpresa.mjs";
export default async req=>{
if(!process.env.TG_TOKEN)return new Response("Falta TG_TOKEN en Netlify",{status:500});
const q=new URL(req.url).searchParams,tx=t=>new Response(t,{headers:{"content-type":"text/plain; charset=utf-8"}});
if(q.has("fixult")){const st=S(),n=q.get("fixult");let ua=await st.get("cfg/ultask",{type:"json"});if(!ua){const L=(await st.list({prefix:"gm/"})).blobs,v=await Promise.all(L.map(b=>st.get(b.key))),x=L.filter((b,i)=>!["Chente","Alki","Cacho","Gerk","Fa","German","Narigon","Gaita","Maikel"].includes(v[i]));if(x.length===1)ua={id:x[0].key.slice(3)}}if(ua&&["Alki","Cacho","Gerk","Fa","German","Narigon","Gaita","Maikel"].includes(n)){await st.set("u/"+ua.id,n);await st.set("gm/"+ua.id,n);await st.delete("cfg/ultask")}return tx(ua?"ok":"nada")}
if(q.has("pausa")){const st=S();if(q.get("pausa")==="0")await st.delete("cfg/pausa");else await st.set("cfg/pausa","1");return tx("pausa="+!!(await st.get("cfg/pausa")))}
if(q.has("alki")){const st=S(),g=await st.get("cfg/chat");const{modified}=await st.set("cfg/alki","1",{onlyIfNew:true});if(!modified||!g)return tx("ya");const t="Alki, Chente te lo pasa por WhatsApp 👍\n\nY para agrandar la letra acá: Ajustes → Ajustes de chat → Tamaño del texto. Así no te perdés nada 👓";const r=await tg("sendMessage",{chat_id:g,text:"🦜 "+t});const{anotar}=await import("../lib/ia.mjs");await anotar(st,"Pajarito",t);return tx(r.ok?"ok":JSON.stringify(r))}
if(q.has("fixchente")){const st=S(),id=await st.get("cfg/chente");if(id){await st.set("u/"+id,"Chente");await st.set("gm/"+id,"Chente")}return tx(id?"ok":"sin tesorero")}
if(q.has("diag")){const st=S(),g=await st.get("cfg/chat");const me=(await tg("getMe",{})).result;const m=g?await tg("getChatMember",{chat_id:g,user_id:me.id}):null;const d=new Date(Date.now()-3*36e5).toISOString().slice(0,10);return tx(JSON.stringify({grupo:!!g,estado:m?.result?.status,lee_todo:me.can_read_all_group_messages,ia_hoy:await st.get("ia/"+d,{type:"json"}),charla:((await st.get("ia/chat",{type:"json"}))||[]).length,clave:!!process.env.ANTHROPIC_API_KEY,fichados:[...new Set((await Promise.all((await st.list({prefix:"u/"})).blobs.map(b=>st.get(b.key)))))],en_grupo:(await grupo(st)).en,chente_cfg:!!(await st.get("cfg/chente")),chente_ficha:await st.get("u/"+(await st.get("cfg/chente"))),miembros:await miembros(st),pend:await Promise.all(["s0","s1","s2"].map(k=>st.get("cfg/pend_"+k)))}))}
if(q.has("ia")){try{const{default:A}=await import("@anthropic-ai/sdk");const r=await new A({maxRetries:0,timeout:15000}).messages.create({model:"claude-haiku-5-5",max_tokens:300,messages:[{role:"user",content:"Sos un loro argentino de Rosario Central. Saludá al grupo en una oración."}]});return tx("OK: "+r.content.filter(b=>b.type==="text").map(b=>b.text).join(""))}catch(e){return tx("ERROR "+(e.status||"")+": "+String(e.message).slice(0,200))}}
if(q.has("invitar")){const g=await S().get("cfg/chat");if(!g)return tx("El bot todavía no vio el grupo.");const r=await tg("createChatInviteLink",{chat_id:g,name:"Pajarito"});return tx(r.ok?r.result.invite_link:"No pude: "+r.description)}
if(q.get("ya")==="m19")return tx(await ya("m19"));
if(q.has("libre")){const h=Math.min(+q.get("libre")||0,12);if(h>0)await S().set("cfg/libre",String(Date.now()+h*36e5));else await S().delete("cfg/libre");return tx(h>0?`🦜 Libre por ${h} horas.`:"🦜 Modo libre apagado.")}
if(q.has("misterio"))return tx(await misterio());
if(q.has("revelar")){await revelar();return tx("🦜 Logo y nombre puestos.")}
const s0=S();const url=new URL("/api/telegram",req.url).href.replace("http://","https://");
const w=await tg("setWebhook",{url,secret_token:secreto(),allowed_updates:["message","callback_query"]});
await tg("setMyName",{name:"El Pajarito 🦜"});
await perfil(await enMisterio());
await s0.delete("cfg/bot");
await tg("setMyCommands",{commands:[{command:"soy",description:"Decí quién sos: /soy Nombre"},{command:"estado",description:"Quién pagó este mes"},{command:"saldo",description:"Cuánta plata hay"},{command:"yo",description:"Cuánto llevás vos"},{command:"gastos",description:"En qué se gastó"},{command:"ayuda",description:"Cómo funciona"},{command:"tesorero",description:"Solo Chente, una vez"},{command:"cuota",description:"Solo Chente: cambiar la cuota"}]});
return new Response(w.ok?"🦜 El Pajarito está conectado. Ya podés usarlo en el grupo.":"Error: "+JSON.stringify(w),{headers:{"content-type":"text/plain; charset=utf-8"}})};
export const config={path:"/api/setup"};
