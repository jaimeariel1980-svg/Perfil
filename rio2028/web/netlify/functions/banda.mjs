import { N,S,pagos,estados,monto,base,tabla,mesIdx } from "../lib/common.mjs";
export default async req=>{
const s=S();
if(req.method==="POST"){const{nombre,estado}=await req.json().catch(()=>({}));
if(!N.includes(nombre)||!["adentro","afuera"].includes(estado))return new Response("no",{status:400});
await s.setJSON(nombre,{estado,ts:Date.now()})}
const[e,p,t]=await Promise.all([estados(s),pagos(s),tabla(s)]);const cur=Math.max(0,Math.min(23,mesIdx()));
const total=Object.values(p).flat().reduce((a,i)=>a+monto(t,i),0);
return Response.json({e,p,total,cuota:base(t,cur)},{headers:{"cache-control":"no-store"}})};
export const config={path:"/api/banda"};
