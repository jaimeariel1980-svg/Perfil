import { N,S,pagos,estados,monto,base,tabla,mesIdx } from "../lib/common.mjs";
async function dolar(s){const c=await s.get("cfg/dolar",{type:"json"});if(c&&Date.now()-c.ts<6*36e5)return c.v;
try{const r=await fetch("https://dolarapi.com/v1/dolares/blue",{signal:AbortSignal.timeout(4000)});const v=(await r.json()).venta;if(v>0){await s.setJSON("cfg/dolar",{v,ts:Date.now()});return v}}catch{}return c?.v||null}
export default async req=>{
const s=S();
if(req.method==="POST"){const{nombre,estado}=await req.json().catch(()=>({}));
if(!N.includes(nombre)||!["adentro","afuera"].includes(estado))return new Response("no",{status:400});
await s.setJSON(nombre,{estado,ts:Date.now()})}
const[e,p,t,usd]=await Promise.all([estados(s),pagos(s),tabla(s),dolar(s)]);const cur=Math.max(0,Math.min(23,mesIdx()));
const total=Object.values(p).flat().reduce((a,i)=>a+monto(t,i),0);
return Response.json({e,p,total,cuota:base(t,cur),usd},{headers:{"cache-control":"no-store"}})};
export const config={path:"/api/banda"};
