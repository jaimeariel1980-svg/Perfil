import { N,S } from "../lib/common.mjs";
import { lista,muroAdd } from "../lib/muro.mjs";
export default async req=>{const s=S();
if(req.method==="POST"){const{n,t}=await req.json().catch(()=>({}));const tx=String(t||"").trim();
if(!N.includes(n)||!tx)return new Response("no",{status:400});
const u=await s.get("mr/"+n,{type:"json"});if(u&&Date.now()-u<8000)return new Response("calma",{status:429});
await s.setJSON("mr/"+n,Date.now());await muroAdd(s,n,tx,false)}
return Response.json(await lista(s),{headers:{"cache-control":"no-store"}})};
export const config={path:"/api/muro"};
