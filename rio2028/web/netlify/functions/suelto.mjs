import { S,tg,revelado } from "../lib/common.mjs";
import { suelto } from "../lib/ia.mjs";
const DIAS=["2026-12-27","2026-12-29"];
export default async()=>{const s=S(),g=await s.get("cfg/chat"),d=new Date(Date.now()-3*36e5).toISOString().slice(0,10);
if(!g||!DIAS.includes(d)||await s.get("cfg/suelto_"+d)||await revelado(s))return;const a=await suelto(s);if(!a)return;
await s.set("cfg/suelto_"+d,"1");await tg("sendMessage",{chat_id:g,text:"🦜 "+a})};
export const config={schedule:"47 0 * * *"};
