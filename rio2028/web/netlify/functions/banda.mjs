import { gastos } from "../lib/info.mjs";
import { REVEAL,tg,N,S,pagos,estados,monto,base,tabla,mesIdx } from "../lib/common.mjs";
async function dolar(s){const c=await s.get("cfg/dolar",{type:"json"});if(c&&Date.now()-c.ts<6*36e5)return c.v;
try{const r=await fetch("https://dolarapi.com/v1/dolares/blue",{signal:AbortSignal.timeout(4000)});const v=(await r.json()).venta;if(v>0){await s.setJSON("cfg/dolar",{v,ts:Date.now()});return v}}catch{}return c?.v||null}
async function bot(s){let u=await s.get("cfg/bot");if(u||!process.env.TG_TOKEN)return u||null;
try{const j=await tg("getMe",{});u=j.result?.username;if(u)await s.set("cfg/bot",u)}catch{}return u||null}
export default async req=>{
const s=S();
if(req.method==="POST"){const{nombre,estado,reset}=await req.json().catch(()=>({}));
if(reset){if(Date.now()>=REVEAL)return new Response("no",{status:403});
const ks=(await Promise.all(["p/","c/","g/"].map(async x=>(await s.list({prefix:x})).blobs.map(b=>b.key)))).flat();
await Promise.all([...N,...ks].map(k=>s.delete(k)))}else{
if(!N.includes(nombre)||!["adentro","afuera"].includes(estado))return new Response("no",{status:400});
await s.setJSON(nombre,{estado,ts:Date.now()})}}
const[e,p,t,usd,b,g]=await Promise.all([estados(s),pagos(s),tabla(s),dolar(s),bot(s),gastos(s)]);const cur=Math.max(0,Math.min(23,mesIdx()));
const total=Object.values(p).flat().reduce((a,i)=>a+monto(t,i),0);
return Response.json({e,p,total,cuota:base(t,cur),usd,bot:b,gastado:g.reduce((a,x)=>a+x.m,0)},{headers:{"cache-control":"no-store"}})};
export const config={path:"/api/banda"};
