import { N,S,pagos,estados,monto } from "../lib/common.mjs";
export default async req=>{
const s=S();
if(req.method==="POST"){const{nombre,estado}=await req.json().catch(()=>({}));
if(!N.includes(nombre)||!["adentro","afuera"].includes(estado))return new Response("no",{status:400});
await s.setJSON(nombre,{estado,ts:Date.now()})}
const[e,p]=await Promise.all([estados(s),pagos(s)]);
const total=Object.values(p).flat().reduce((a,i)=>a+monto(i),0);
return Response.json({e,p,total},{headers:{"cache-control":"no-store"}})};
export const config={path:"/api/banda"};
