import { S,tg,REVEAL,MIN,miembros,revelado } from "./common.mjs";
const U="https://algo-se-esta-cocinando.netlify.app";
async function subir(m,campos,archivo){const fd=new FormData();for(const[k,v]of Object.entries(campos))fd.append(k,typeof v==="string"?v:JSON.stringify(v));
fd.append("f",await(await fetch(U+"/"+archivo)).blob(),archivo);return(await fetch(`https://api.telegram.org/bot${process.env.TG_TOKEN}/${m}`,{method:"POST",body:fd})).json()}
const foto=(g,a)=>Promise.all([g&&subir("setChatPhoto",{chat_id:g,photo:"attach://f"},a).catch(()=>{}),subir("setMyProfilePhoto",{photo:{type:"static",photo:"attach://f"}},a.replace("-grupo","")).catch(()=>{})]);
export async function perfil(mist){await tg("setMyShortDescription",{short_description:mist?"???":"Ordem e Birra. Tirá el comprobante, yo anoto. Río 2028."});
await tg("setMyDescription",{description:mist?"🦜 …\nAlgo se está cocinando.\nNo seas pollera.":"🦜 Soy el Pajarito. Ordem e Birra.\n1. soy TuNombre\n2. Del 1 al 10, foto del comprobante\n3. Chente confirma ✅\nNo seas pollera."})}
export async function misterio(){const s=S(),g=await s.get("cfg/chat");if(!g)return"El bot todavía no vio el grupo. Escribí algo en el grupo y probá de nuevo.";
const c=await tg("getChat",{chat_id:g});if(c.ok&&c.result.title!=="???"&&!await s.get("cfg/titulo"))await s.set("cfg/titulo",c.result.title);
await tg("setChatTitle",{chat_id:g,title:"???"});await foto(g,"misterio.png");await perfil(true);return"🦜 Modo misterio activado. El 1/1 a las 00:01 vuelve todo solo."}
export async function revelar(){const s=S(),g=await s.get("cfg/chat");if(g)await tg("setChatTitle",{chat_id:g,title:await s.get("cfg/titulo")||"RÍO 2028 · Ordem e Birra"});
await foto(g,"logo-grupo.png");await perfil(false)}
const T={
 m19:{desde:"2026-12-24T22:55:00Z",hasta:"2026-12-25T02:00:00Z",go:async g=>{let r;for(const t of ["🦜 ¡Bienvenido, Gaita! Feliz Navidad allá en España 🎄 A esta hora ya debés estar con el turrón, y acá todavía estamos prendiendo el fuego.\n\nYa está la mesa chica, pero faltan algunos polleras...","Volvemos a Río, Gaita. Como en 2019 con Alki, el Narigón, Chente y el garca de Bombi… pero esta vez sin traidores: <b>Río 2028</b>. La idea es arrancar con tiempo, ir juntando de a poco y administrar la plata del viaje para que en 2028 no nos agarre en bolas. Y esta vez venís sí o sí 👀\n\n¿Por qué Telegram? Porque acá se conectan apps como yo para llevar las cuentas: tiran el comprobante y se anota solo. En WhatsApp lo tendría que hacer Chente a mano… y ya saben, empleado público del PAMI 😴","¿Y quién soy? El <b>Pajarito</b>, un asistente virtual (un bot, no me inviten al asado). Quién sabe, capaz termino siendo parte de Sabor Sabor antes que el Yankee.\n\nCualquier cosa, pongan Pajarito y respondo: si necesitan algo o si quieren hablar al pedo, como le gusta a Lanzini.\n\nEl resto, el 1/1. Feliz Navidad, pibes 🍺"]){r=await tg("sendMessage",{chat_id:g,parse_mode:"HTML",text:t});if(!r.ok)break;await new Promise(z=>setTimeout(z,2500))}return r}},
 s0:{desde:"2026-12-25T03:00:00Z",hasta:"2026-12-25T08:00:00Z",go:g=>tg("sendMessage",{chat_id:g,parse_mode:"HTML",text:`🎄🦜 …\n\n<b>Feliz Navidad.</b>\nAlgo se está cocinando.\n\n👉 ${U}\n\nNo le cuentes a nadie. No seas pollera.`})},
 s1:{desde:"2027-01-01T02:25:00Z",hasta:"2027-01-01T03:00:00Z",go:g=>tg("sendMessage",{chat_id:g,parse_mode:"HTML",text:"🦜 …\n\n<b>Algo se está cocinando.</b>\nEn media hora se sabe.\n\nNo le cuentes a nadie. No seas pollera."})},
 s2:{desde:"2027-01-01T03:00:00Z",hasta:"2027-01-01T06:00:00Z",go:async g=>{await revelar();const r=await tg("sendPhoto",{chat_id:g,photo:U+"/logo-grupo.png",parse_mode:"HTML",caption:`🍺🍺🍺 <b>¡ORDEM E BIRRA!</b>\n\n<b>RÍO 2028.</b> Nos vamos todos.\n👉 ${U}\n\nPrimera cuota: del 1 al 10 de enero.\nTirá el comprobante acá y yo anoto.\n\n¿Quién se sube al avión?`});
  if(r.result)await tg("pinChatMessage",{chat_id:g,message_id:r.result.message_id});
await tg("sendMessage",{chat_id:g,parse_mode:"HTML",text:"🦜 <b>Y sí, pollerudos. Soy yo, el Pajarito. Me quedo a vivir acá.</b>\n\n📸 Del 1 al 10 tirás el comprobante y lo anoto.\n💰 <b>saldo</b>: cuánta plata hay (en pesos, dólares y latas de Spaten)\n📋 <b>estado</b>: quién pagó y quién se hace el pollera\n🙋 <b>yo</b>: cuánto llevás vos\n🧾 <b>gastos</b>: en qué se gastó\n✈️ <b>viaje</b>: cuántos días faltan\n\nY si me nombran, charlo. Los conozco a todos. Ojo con lo que dicen 👀"});return r}}};
export async function sorpresa(k){const t=T[k],now=Date.now();if(now<Date.parse(t.desde)||now>Date.parse(t.hasta))return;
const s=S(),g=await s.get("cfg/chat");if(!g||await s.get("cfg/"+k))return;const n=await miembros(s);
if(n<MIN){await s.set("cfg/pend_"+k,"1");if(k==="s2")await tg("sendMessage",{chat_id:g,text:`🦜 Feliz año, pollerudos. Somos ${n}. Con menos de ${MIN} no arranco. Faltan ${MIN-n}: traigan a los que faltan y ahí se sabe todo 👀`});return}
const r=await t.go(g);if(r?.ok)await s.set("cfg/"+k,"1")}
export async function pendientes(s){const g=await s.get("cfg/chat");if(!g)return;const p=await Promise.all(["s0","s1","s2"].map(k=>s.get("cfg/pend_"+k)));if(!p.some(Boolean)||await miembros(s)<MIN)return;
const run=async k=>{if(await s.get("cfg/"+k))return;const r=await T[k].go(g);if(r?.ok)await s.set("cfg/"+k,"1")};
if(p[2])await run("s2");else{if(p[0])await run("s0");if(p[1])await run("s1")}
await Promise.all(["s0","s1","s2"].map(k=>s.delete("cfg/pend_"+k)))}
export const enMisterio=async s=>!(await revelado(s||S()));

export async function ya(k){const s=S(),g=await s.get("cfg/chat");if(!g||!T[k])return"no";if(await s.get("cfg/"+k))return"ya enviado";await s.set("cfg/"+k,"1");const r=await T[k].go(g);if(!r?.ok){await s.delete("cfg/"+k);return"error: "+(r?.description||"")}return"enviado"}
