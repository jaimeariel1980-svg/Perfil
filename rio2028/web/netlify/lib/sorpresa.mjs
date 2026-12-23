import { S,tg } from "./common.mjs";
const URL_="https://rumbo-a-rio-2028.netlify.app";
const T={
 s1:{desde:"2027-01-01T02:25:00Z",hasta:"2027-01-01T03:00:00Z",go:g=>tg("sendMessage",{chat_id:g,parse_mode:"HTML",text:"🦜 …\n\n<b>Algo se está cocinando.</b>\nEn media hora se sabe.\n\nNo le cuentes a nadie. No seas pollera."})},
 s2:{desde:"2027-01-01T03:00:00Z",hasta:"2027-01-01T06:00:00Z",go:async g=>{const r=await tg("sendPhoto",{chat_id:g,photo:URL_+"/logo-grupo.png",parse_mode:"HTML",caption:`🍺🍺🍺 <b>¡ORDEM E BIRRA!</b>\n\n<b>RÍO 2028.</b> Nos vamos todos.\n👉 ${URL_}\n\nPrimera cuota: del 1 al 10 de enero.\nTirá el comprobante acá y yo anoto.\n\n¿Quién se sube al avión?`});
  if(r.result)await tg("pinChatMessage",{chat_id:g,message_id:r.result.message_id});return r}}};
export async function sorpresa(k){const t=T[k],now=Date.now();if(now<Date.parse(t.desde)||now>Date.parse(t.hasta))return;
const s=S(),g=await s.get("cfg/chat");if(!g||await s.get("cfg/"+k))return;const r=await t.go(g);if(r?.ok)await s.set("cfg/"+k,"1")}
