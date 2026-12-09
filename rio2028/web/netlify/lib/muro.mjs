import { tg } from "./common.mjs";
const esc=t=>t.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]);
export async function lista(s){const{blobs}=await s.list({prefix:"m/"});const k=blobs.map(b=>b.key).sort().slice(-80);
return(await Promise.all(k.map(x=>s.get(x,{type:"json"})))).filter(Boolean)}
export async function muroAdd(s,n,t,deTg){t=t.slice(0,280);const ts=Date.now();await s.setJSON(`m/${String(ts).padStart(15,"0")}`,{n,t,ts,tg:!!deTg});
if(!deTg){const g=await s.get("cfg/chat");if(g)await tg("sendMessage",{chat_id:g,text:`💬 <b>${n}</b> en la charla: ${esc(t)}`,parse_mode:"HTML"}).catch(()=>{})}}
