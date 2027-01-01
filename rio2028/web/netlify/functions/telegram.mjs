import { responder,intent } from "../lib/info.mjs";
import { charlar,anotar } from "../lib/ia.mjs";
import { pendientes } from "../lib/sorpresa.mjs";
import { leer,resumen } from "../lib/leer.mjs";
import { revelado,MIN,REVEAL,dia,N,S,tg,pagos,estados,mesIdx,monto,tabla,ag,mes,fmt,secreto,proxima,quien,grupo } from "../lib/common.mjs";
const SI=["Esa lata ya es tuya 🍺","Copacabana te espera, ídolo.","Así se hace, nada de pollerudo.","El loro está orgulloso. Un poco borracho, pero orgulloso."];
const CH=["🦜 ¿Me llamaban? Estaba tomando una birra.","🦜 Presente. Ordem e Birra.","🦜 Yo solo anoto. Los chismes no son lo mío. Bueno, un poco.","🦜 Del 1 al 10 se paga. Lo demás, charlen tranquilos.","🦜 ¿Alguien dijo Copacabana?","🦜 Mirá cómo vamos 👉 https://algo-se-esta-cocinando.netlify.app","🦜 No seas pollera.","🦜 Acá estoy. Un poco borracho, pero estoy."];
const r=a=>a[Math.floor(Math.random()*a.length)];
const ok=()=>new Response("ok");
const decir=(chat,text,extra={})=>tg("sendMessage",{chat_id:chat,text,parse_mode:"HTML",...extra});
async function estado(s){const cur=Math.max(0,Math.min(23,mesIdx()));const[p,e,t]=await Promise.all([pagos(s),estados(s),tabla(s)]);
const act=N.filter(n=>e[n]?.estado!=="afuera");const si=act.filter(n=>p[n].includes(cur)),no=act.filter(n=>!p[n].includes(cur));
const tot=Object.values(p).flat().reduce((a,i)=>a+monto(t,i),0);
return `🦜 <b>${mes(cur)}</b> · cuota ${fmt(monto(t,cur))}\n✅ ${si.join(", ")||"nadie todavía"}\n🐔 ${no.join(", ")||"nadie. ¡Grande, galera!"}\n\n🍺 En la vaquita: <b>${fmt(tot)}</b>\n👉 https://algo-se-esta-cocinando.netlify.app`}
async function pedir(s,n,chat,mid,tipo,fr,lec){if((await s.get(n,{type:"json"}))?.estado!=="adentro"){await decir(chat,`🦜 Pará, <b>${n}</b>: primero subite al avión. Entrá a la página y tocá <b>ME SUBO</b> 👉 https://algo-se-esta-cocinando.netlify.app\nDespués mandá el comprobante de nuevo.`,{reply_to_message_id:mid});return}const p=await pagos(s),i=proxima(p[n],mesIdx()),key=`${chat}_${mid}`;await s.setJSON("c/"+key,{n,i,f:fr});
const g=tipo==="private"&&await s.get("cfg/chat");let dest=chat,rt=mid;
if(g){const f=await tg("forwardMessage",{chat_id:g,from_chat_id:chat,message_id:mid});if(f.ok){dest=g;rt=f.result.message_id;await decir(chat,"🦜 Recibido. Se lo paso a Chente en el grupo.")}}
await decir(dest,`🦜 Comprobante de <b>${n}</b> para ${mes(i)} (${fmt(monto(await tabla(s),i))}).${lec?"\n"+lec.replace(/[<>&]/g,""):""}\nChente, ¿confirmás?`,{reply_to_message_id:rt,reply_markup:{inline_keyboard:[[{text:"✅ Confirmar",callback_data:"ok|"+key},{text:"❌ Rechazar",callback_data:"no|"+key}],[{text:"🙈 No era un comprobante",callback_data:"nn|"+key}]]}})}
async function chequear(s,n,chat,mid,tipo,fr,lec){if((await s.get(n,{type:"json"}))?.estado!=="adentro"){await decir(chat,`🦜 Pará, <b>${n}</b>: primero subite al avión. Entrá a la página y tocá <b>ME SUBO</b> 👉 https://algo-se-esta-cocinando.netlify.app\nDespués mandá el comprobante de nuevo.`,{reply_to_message_id:mid});return}const p=await pagos(s),i=proxima(p[n],mesIdx()),k=`${chat}_${mid}`,cu=monto(await tabla(s),i);await s.setJSON("v/"+k,{n,t:tipo,f:fr,lec:lec?resumen(lec,cu):null});
await decir(chat,`🦜 ${resumen(lec,cu).replace(/[<>&]/g,"")}\n\nLo anoto como cuota de <b>${n}</b> de ${mes(i)} (${fmt(cu)}). ¿Está bien?`,{reply_to_message_id:mid,reply_markup:{inline_keyboard:[[{text:"✅ Sí",callback_data:"vs|"+k},{text:"👤 Es de otro",callback_data:"vo|"+k}],[{text:"🙈 No era un comprobante",callback_data:"vn|"+k}]]}})}
export default async req=>{
if(req.headers.get("x-telegram-bot-api-secret-token")!==secreto())return new Response("no",{status:401});
const up=await req.json().catch(()=>({}));const s=S(),PRE=!(await revelado(s));
if(up.callback_query){const q=up.callback_query,[acc,key]=q.data.split("|");
if(acc==="soy"){const[,n,k]=q.data.split("|"),w=await s.get("q/"+k,{type:"json"});
if(!w){await tg("answerCallbackQuery",{callback_query_id:q.id});return ok()}
if(String(q.from.id)!==String(w.f)){await tg("answerCallbackQuery",{callback_query_id:q.id,text:"Ese comprobante no es tuyo, pícaro 🦜",show_alert:true});return ok()}
await s.delete("q/"+k);await s.set("u/"+q.from.id,n);await tg("answerCallbackQuery",{callback_query_id:q.id,text:`Anotado: sos ${n} 🍺`});
await tg("deleteMessage",{chat_id:q.message.chat.id,message_id:q.message.message_id});const i=k.lastIndexOf("_");await pedir(s,n,k.slice(0,i),+k.slice(i+1),w.t,w.f);return ok()}
if(["vs","vo","vn","vp"].includes(acc)){const k=acc==="vp"?q.data.split("|")[2]:key,w=await s.get("v/"+k,{type:"json"});
if(!w){await tg("answerCallbackQuery",{callback_query_id:q.id});return ok()}
if(String(q.from.id)!==String(w.f)&&String(q.from.id)!==await s.get("cfg/chente")){await tg("answerCallbackQuery",{callback_query_id:q.id,text:"Eso lo responde el que lo mandó 🦜",show_alert:true});return ok()}
await tg("answerCallbackQuery",{callback_query_id:q.id});
if(acc==="vo"){const B=N.map(x=>({text:x,callback_data:`vp|${x}|${k}`}));await tg("editMessageText",{chat_id:q.message.chat.id,message_id:q.message.message_id,text:"🦜 ¿De quién es la cuota?",reply_markup:{inline_keyboard:[B.slice(0,3),B.slice(3,6),B.slice(6)]}});return ok()}
await s.delete("v/"+k);await tg("deleteMessage",{chat_id:q.message.chat.id,message_id:q.message.message_id});if(acc==="vn")return ok();
const i=k.lastIndexOf("_");await pedir(s,acc==="vp"?q.data.split("|")[1]:w.n,k.slice(0,i),+k.slice(i+1),w.t,w.f,w.lec);return ok()}
if(acc==="nn"){const pd=await s.get("c/"+key,{type:"json"});const ch=await s.get("cfg/chente");
if(pd&&String(q.from.id)!==String(pd.f)&&String(q.from.id)!==ch){await tg("answerCallbackQuery",{callback_query_id:q.id,text:"Eso lo decide el que la mandó 🦜",show_alert:true});return ok()}
if(pd)await s.delete("c/"+key);await tg("answerCallbackQuery",{callback_query_id:q.id,text:"Dale, era una foto nomás 🙈"});await tg("deleteMessage",{chat_id:q.message.chat.id,message_id:q.message.message_id});return ok()}
if(String(q.from.id)!==await s.get("cfg/chente")){await tg("answerCallbackQuery",{callback_query_id:q.id,text:"Solo Chente confirma, pícaro 🦜",show_alert:true});return ok()}
const pend=await s.get("c/"+key,{type:"json"});await tg("answerCallbackQuery",{callback_query_id:q.id});
if(!pend)return ok();await s.delete("c/"+key);
let t;if(acc==="ok"){await s.setJSON(`p/${pend.n}/${pend.i}`,{ts:Date.now(),m:mesIdx()});const e=await s.get(pend.n,{type:"json"});if(!e||e.estado!=="adentro")await s.setJSON(pend.n,{estado:"adentro",ts:Date.now()});
const tb=await tabla(s),n=(await pagos(s))[pend.n].length;
t=`✅ <b>${pend.n}</b> pagó ${mes(pend.i)} (${fmt(monto(tb,pend.i))}). Lleva ${n}/24. ${r(SI)}\n\n🍺 La vaquita creció. Mirá cuánto 👉 https://algo-se-esta-cocinando.netlify.app`}
else t=`❌ Comprobante de ${pend.n} rechazado por Chente. Revisalo y mandalo de nuevo.`;
await tg("editMessageText",{chat_id:q.message.chat.id,message_id:q.message.message_id,text:t,parse_mode:"HTML"});return ok()}
const m=up.message;if(!m)return ok();
if(m.chat.type!=="private"&&m.left_chat_member&&!m.left_chat_member.is_bot){await s.delete("gm/"+m.left_chat_member.id);return ok()}const chat=m.chat.id,txt=(m.text||m.caption||"").trim().replace(/^(soy\s+\S+|cuota(\s+[\d.]+)?|gasto\s+-?[\d.]+.*|tesorero|estado|ayuda|saldo|gastos|yo|viaje)$/i,"/$1");
if(m.chat.type!=="private")await s.set("cfg/chat",String(chat));
if(m.chat.type==="private"&&/^\/?bienvenida$/i.test(txt))m.new_chat_members=[{...m.from,prueba:1}];
if(m.new_chat_members){const h=m.new_chat_members.filter(u=>!u.is_bot),prueba=h[0]?.prueba;if(!h.length)return ok();
const c=await tg("getChatMemberCount",{chat_id:prueba?(await s.get("cfg/chat"))||chat:chat}),van=c.ok?c.result-1:null,pre=PRE;
for(const u of h){const n=quien([u.first_name,u.last_name,u.username].join(" "));if(n&&!prueba&&!await s.get("u/"+u.id))await s.set("u/"+u.id,n);if(!prueba){await s.set("gm/"+u.id,n||await s.get("u/"+u.id)||u.first_name||"?");await s.set("tn/"+u.id,[u.first_name,u.last_name].filter(Boolean).join(" ")+(u.username?" (@"+u.username+")":""))}
const nom=(u.first_name||"che").replace(/[<>&]/g,"");
await decir(chat,pre?`🦜 Llegó <b>${nom}</b>.\n\n…\nAlgo se está cocinando… y no es el asado de Alki.\nEn estos días vas a tener novedades. Quedate cerca.${van?`\n\n👀 Ya van ${van} de 9.${van<MIN?` Con ${MIN} arrancamos.`:""}`:""}`
:`🦜 ¡Llegó <b>${nom}</b>! Bienvenido a Ordem e Birra 🍺\n👉 https://algo-se-esta-cocinando.netlify.app\n\nEscribí <b>soy</b> y tu nombre, y del 1 al 10 transferí al alias <b>riosabor2028</b> y tirá el comprobante acá.${van?`\n\n✈️ Ya van ${van} de 9.`:""}`)}
if(!prueba&&van>=MIN)await pendientes(s);
return ok()}
let yo=await s.get("u/"+m.from.id);{const ch=await s.get("cfg/chente"),sy=(txt.match(/\bsoy\s+(?:el\s+)?(\S+)/i)||[])[1],n=String(m.from.id)===ch?"Chente":sy&&quien(sy);if(n&&n!==yo){yo=n;await s.set("u/"+m.from.id,n)}}if(m.chat.type!=="private"&&!m.from.is_bot){if(!yo){const n=quien([m.from.first_name,m.from.last_name,m.from.username].join(" "));if(n){yo=n;await s.set("u/"+m.from.id,n)}}const mm=yo||m.from.first_name||"?";if(await s.get("gm/"+m.from.id)!==mm)await s.set("gm/"+m.from.id,mm);const tn=[m.from.first_name,m.from.last_name].filter(Boolean).join(" ")+(m.from.username?" (@"+m.from.username+")":"");if(await s.get("tn/"+m.from.id)!==tn)await s.set("tn/"+m.from.id,tn);}
if(m.chat.type==="private"&&txt&&String(m.from.id)===await s.get("cfg/chente")){
const vistos=async()=>{const ids=[...new Set((await s.list({prefix:"gm/"})).blobs.map(b=>b.key.slice(3)))];return(await Promise.all(ids.map(async id=>({id,tn:(await s.get("tn/"+id))||(await s.get("gm/"+id))||"?",n:await s.get("u/"+id)})))).sort((a,b)=>a.tn.localeCompare(b.tn))};
if(/^\/?(quienes|quiénes|lista|fichas)\??$/i.test(txt)){const L=await vistos(),G=await grupo(s);await decir(chat,L.length?"🦜 Los que vi en el grupo:\n"+L.map((x,i)=>`${i+1}. ${x.tn.replace(/[<>&]/g,"")} → ${x.n?"<b>"+x.n+"</b>":"❓ sin fichar"}`).join("\n")+`\n\nFaltan: ${G.faltan.join(", ")||"nadie"}\n\nPara fichar: <b>3 es Cacho</b> (número de la lista y apodo).`:"🦜 Todavía no vi a nadie escribir en el grupo.");return ok()}
const mf=txt.match(/^(\d{1,2})\s*(?:es|=|->|→)\s*(\S+)\s*$/i);if(mf){const L=await vistos(),x=L[+mf[1]-1],n=quien(mf[2]);if(!x||!n){await decir(chat,!x?"🦜 Ese número no está en la lista. Mandá <b>quienes</b>.":`🦜 No conozco ese apodo. Usá uno de: ${N.join(", ")}`);return ok()}
await s.set("u/"+x.id,n);await s.set("gm/"+x.id,n);await decir(chat,`🦜 Anotado: ${x.tn.replace(/[<>&]/g,"")} es <b>${n}</b>.`);return ok()}}
const rt=m.reply_to_message;{const ua=await s.get("cfg/ultask",{type:"json"});if(yo==="Chente"&&ua&&Date.now()-ua.ts<36e5*6&&!(rt&&!rt.from?.is_bot)&&/^(es|ese es|este es|él es|el es)\s+\S+\s*$/i.test(txt)){const n=quien(txt);if(n){await s.set("u/"+ua.id,n);await s.set("gm/"+ua.id,n);await s.delete("cfg/ultask");await decir(chat,`🦜 Anotado: es <b>${n}</b>.`,{reply_to_message_id:m.message_id});return ok()}}}
if(yo==="Chente"&&rt&&!rt.from?.is_bot&&rt.from?.id!==m.from.id&&/^(es|este es|ese es|él es|el es)?\s*\S+\s*$/i.test(txt)){const n=quien(txt);if(n){await s.set("u/"+rt.from.id,n);await s.set("gm/"+rt.from.id,n);await decir(chat,`🦜 Anotado: ese es <b>${n}</b>.`,{reply_to_message_id:rt.message_id});return ok()}}
const PAU=!!(await s.get("cfg/pausa"));if(!PAU&&m.chat.type!=="private"&&!yo&&!m.from.is_bot&&!/^\/soy\b/i.test(txt)&&!await s.get("ask/"+m.from.id)){await s.set("ask/"+m.from.id,"1");await s.setJSON("cfg/ultask",{id:m.from.id,ts:Date.now()});await decir(chat,`🦜 Che, ${(m.from.first_name||"vos").replace(/[<>&]/g,"")}, no te tengo fichado. ¿Quién sos? Escribí <b>soy</b> y tu apodo (Gerk, Fa, Cacho, Alki...).`,{reply_to_message_id:m.message_id})}
if(/^\/soy\b/i.test(txt)){const n=quien(txt.replace(/^\/soy(@\w+)?/i,""));if(!n)await decir(chat,`¿Quién? Escribí /soy y tu nombre: ${N.join(", ")}`);else{await s.set("u/"+m.from.id,n);await decir(chat,`🦜 Anotado: sos <b>${n}</b>. Ahora tirá los comprobantes acá.`)}}
else if(/^\/tesorero\b/i.test(txt)){const{modified}=await s.set("cfg/chente",String(m.from.id),{onlyIfNew:true});await decir(chat,modified?"🦜 Tesorero registrado. Vos confirmás los pagos.":"Ya hay tesorero, máquina.")}
else if(/^\/(saldo|gastos|yo|viaje|cuota)\s*$/i.test(txt))await decir(chat,PRE?"🦜 …\nAlgo se está cocinando. Paciencia.":await responder(s,txt.slice(1).toLowerCase().trim(),yo));
else if(/^\/gasto\b/i.test(txt)){const mm=txt.match(/^\/gasto\s+(-?[\d.]+)\s*(.*)$/i),v=mm?parseInt(mm[1].replace(/\./g,""),10):0;
if(String(m.from.id)!==await s.get("cfg/chente"))await decir(chat,"🦜 Los gastos los anota solo Chente.");
else if(!v)await decir(chat,"Escribí: gasto 250000 pasajes Gerk");
else{await s.setJSON(`g/${Date.now()}`,{m:v,d:mm[2].trim(),ts:Date.now()});await decir(chat,`🧾 Anotado: ${fmt(v)}${mm[2]?` · ${mm[2].trim().replace(/[<>&]/g,"")}`:""}.\n\n`+await responder(s,"saldo"))}}
else if(/^\/cuota\b/i.test(txt)){const v=parseInt(txt.replace(/\D/g,""),10);
if(String(m.from.id)!==await s.get("cfg/chente"))await decir(chat,"🦜 La cuota la cambia solo Chente, pícaro.");
else if(!v||v<1000)await decir(chat,"Escribí /cuota y el monto. Ej: /cuota 35000");
else{const t=await tabla(s),d=Math.max(0,mesIdx()+1);const nt=t.filter(x=>x.d<d).concat([{d,v}]);await s.setJSON("cfg/cuota",nt);await decir(chat,`🦜 Nueva cuota desde ${mes(d)}: <b>${fmt(v)}</b> (aguinaldo ${fmt(Math.round(v*1.5))}). La inflación nos pegó, pero la birra no se negocia 🍺`)}}
else if(/^\/estado\b/i.test(txt))await decir(chat,PRE?"🦜 …\nAlgo se está cocinando. Paciencia.":await responder(s,"estado"));
else if(/^\/(start|ayuda)\b/i.test(txt))await decir(chat,PRE?"🦜 …\nAlgo se está cocinando. Paciencia.\nNo seas pollera.":"🦜 <b>Soy el Pajarito. Ordem e Birra.</b>\n\n1. <b>soy</b> TuNombre (una sola vez)\n2. Del 1 al 10 transferí al alias <b>riosabor2028</b> (Ualá) y tirá la foto del comprobante acá\n3. Chente confirma ✅\n\n<b>Preguntame:</b>\n• <b>estado</b>: quién pagó y quién debe\n• <b>saldo</b>: cuánta plata hay\n• <b>yo</b>: cuánto llevás vos\n• <b>gastos</b>: en qué se gastó\n• <b>cuota</b> · <b>viaje</b>\nO nombrame: \"pajarito, ¿quién falta pagar?\"\n\nalgo-se-esta-cocinando.netlify.app");
else if((m.photo||m.document)&&m.chat.type==="private"&&/^\s*prueba\b/i.test(m.caption||"")&&String(m.from.id)===await s.get("cfg/chente")){const j=await leer(m);await decir(chat,"🧪 Prueba (no se anota nada):\n"+resumen(j,30000).replace(/[<>&]/g,"")+(j?.err?`\n\n(error: ${j.err})`.replace(/[<>&]/g,""):j?`\n\nDestinatario: ${j.destino||"?"}`.replace(/[<>&]/g,""):""),{reply_to_message_id:m.message_id})}
else if(m.photo||m.document){const n=quien(m.caption)||yo||quien([m.from.first_name,m.from.last_name,m.from.username].join(" "));
const kw=/comprob|pago|pagu[eé]|cuota|transf/i.test(m.caption||""),pdf=/pdf/i.test(m.document?.mime_type||""),cu=mesIdx(),ya=n&&(await pagos(s))[n]?.includes(cu);
if(!(kw||pdf||m.chat.type==="private"||(!PRE&&dia()<=12&&!ya)))return ok();
if(n){if(!yo)await s.set("u/"+m.from.id,n);await chequear(s,n,chat,m.message_id,m.chat.type,m.from.id,await leer(m).then(j=>j?.err?null:j))}
else{await s.setJSON(`q/${chat}_${m.message_id}`,{f:m.from.id,t:m.chat.type});const k=`${chat}_${m.message_id}`;const B=N.map(x=>({text:x,callback_data:`soy|${x}|${k}`}));
await decir(chat,"🦜 Lindo comprobante. ¿Quién sos? Tocá tu nombre (una sola vez y te recuerdo).",{reply_to_message_id:m.message_id,reply_markup:{inline_keyboard:[B.slice(0,3),B.slice(3,6),B.slice(6)]}})}}
else if(txt&&PAU){}
else if(txt){const kv="ia/conv",lib=+(await s.get("cfg/libre"))||0,nom=/(^|[^a-záéíóúñ])(p[aá]jar[a-záéíóúñ]*|lor(o|it[oa])s?)(?![a-záéíóúñ])/i.test(txt)||!!m.reply_to_message?.from?.is_bot,cal=!!(await s.get("cfg/callado")),abierto=!cal&&((+(await s.get(kv))||0)>Date.now()||(Date.now()-(+(await s.get("ia/post"))||0)<108e5)),k=intent(txt),pre=PRE,yo2=yo||m.from.first_name||"Alguien",esc=x=>x&&"🦜 "+x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
if(m.chat.type!=="private")await anotar(s,yo2,txt);const ans=pre&&((/\?/.test(txt)&&/esto|grupo|qu[eé] (es|onda|pasa|hay)|se trata|sorpresa|bot|loro|cocinando|cu[aá]ndo|telegram|whats|wsp|wpp|para qu[eé]|por qu[eé]/i.test(txt))||/telegram|whats|wsp|wpp|para qu[eé] (es|sirve|carajo|verga|mierda)?.{0,15}(esto|grupo)|qu[eé] (es|carajo es|verga es|mierda es) esto|de qu[eé] se trata|qui[eé]n arm[oó]|qui[eé]n (es|sos) (el|vos)/i.test(txt));
if(nom||(!cal&&ans)||m.chat.type==="private"||(k&&(txt.includes("?")||txt.length<80))){if(!cal&&(nom||ans))await s.set(kv,String(Date.now()+18e4));await decir(chat,pre?(esc(await charlar(s,yo2,txt,false,true))||r(["🦜 …","🦜 Shhh. Algo se está cocinando.","🦜 Todavía no puedo hablar.","🦜 Paciencia, pollera."])):k?await responder(s,k,yo):(esc(await charlar(s,yo2,txt))||(nom?r(CH):"🦜 No te entendí. Escribí ayuda.")),{reply_to_message_id:m.message_id})}
else if(abierto&&m.chat.type!=="private"){const x=esc(await charlar(s,yo2,txt,false,pre,true));if(x){await s.set(kv,String(Date.now()+18e4));await decir(chat,x,{reply_to_message_id:m.message_id})}}
else{if(lib>Date.now()&&m.chat.type!=="private"){const x=esc(await charlar(s,yo2,txt,true,pre)),h=(await s.get("ia/chat",{type:"json"}))||[];if(x&&h[h.length-2]===`${yo2}: ${txt.slice(0,300)}`)await decir(chat,x,{reply_to_message_id:m.message_id})}
if(/\b(birras?|cervezas?|chopp?s?|caipirinhas?)\b/i.test(txt))await tg("setMessageReaction",{chat_id:chat,message_id:m.message_id,reaction:[{type:"emoji",emoji:"🍾"}]});
}}
return ok()};
export const config={path:"/api/telegram"};
