import { getStore } from "@netlify/blobs";
const N=["Chente","Alki","Ger","Fabi","Cacho","el Narigón","Michael","Herc","el Gaita"];
export default async req=>{
const s=getStore({name:"banda",consistency:"strong"});
if(req.method==="POST"){const{nombre,estado}=await req.json().catch(()=>({}));
if(!N.includes(nombre)||!["adentro","afuera"].includes(estado))return new Response("no",{status:400});
await s.setJSON(nombre,{estado,ts:Date.now()})}
const out={};await Promise.all(N.map(async n=>{out[n]=await s.get(n,{type:"json"})}));
return Response.json(out,{headers:{"cache-control":"no-store"}})};
export const config={path:"/api/banda"};
