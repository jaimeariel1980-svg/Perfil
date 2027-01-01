import { S,tg,revelado } from "../lib/common.mjs";
import { suelto } from "../lib/ia.mjs";
const QUIETO=48*36e5,MAX=2;
export default async()=>{const s=S(),g=await s.get("cfg/chat");if(!g||await s.get("cfg/pausa")||await s.get("cfg/callado"))return;
const ult=+(await s.get("ia/ult"))||0;if(!ult||Date.now()-ult<QUIETO)return;
const a0=new Date(Date.now()-3*36e5),lun=new Date(a0);lun.setUTCDate(a0.getUTCDate()-(a0.getUTCDay()+6)%7);const k="ia/sem/"+lun.toISOString().slice(0,10);
const n=+(await s.get(k))||0;if(n>=MAX)return;const a=await suelto(s,!(await revelado(s)));if(!a)return;
await s.set(k,String(n+1));await tg("sendMessage",{chat_id:g,text:"🦜 "+a});await s.set("ia/conv",String(Date.now()+12e4));await s.set("ia/post",String(Date.now()))};
export const config={schedule:"37 11 * * *"};
