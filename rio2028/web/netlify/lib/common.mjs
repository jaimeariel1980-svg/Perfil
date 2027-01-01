import { getStore } from "@netlify/blobs";
import { createHash } from "node:crypto";
export const N=["Gerk","Fa","Chente","Alki","German","Cacho","Narigon","Gaita","Maikel"];
export const REVEAL=Date.parse("2027-01-01T03:01:00Z"),MIN=5;
export async function revelado(s){return Date.now()>=REVEAL&&!!(await s.get("cfg/s2"))}
export const S=()=>getStore({name:"banda",consistency:"strong"});
const ART=d=>new Date(d.getTime()-3*36e5);
export const mesIdx=(d=new Date())=>{const a=ART(d);return(a.getUTCFullYear()-2027)*12+a.getUTCMonth()};
export const dia=(d=new Date())=>ART(d).getUTCDate();
export const BASE=30000;
export async function cot(s,k,u){const c=await s.get("cfg/"+k,{type:"json"});if(c&&Date.now()-c.ts<6*36e5)return c.v;
try{const v=(await(await fetch(u,{signal:AbortSignal.timeout(4000)})).json()).venta;if(v>0){await s.setJSON("cfg/"+k,{v,ts:Date.now()});return v}}catch{}return c?.v||null}
export const DOL=s=>cot(s,"dolar","https://dolarapi.com/v1/dolares/blue"),REAL=s=>cot(s,"real","https://dolarapi.com/v1/cotizaciones/brl");
export const ag=i=>i%12==5||i%12==11;
export async function tabla(s){return(await s.get("cfg/cuota",{type:"json"}))||[{d:0,v:BASE}]}
export const base=(t,i)=>{let v=BASE;for(const x of t)if(i>=x.d)v=x.v;return v};
export const monto=(t,i)=>ag(i)?Math.round(base(t,i)*1.5):base(t,i);
const MS=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
export const mes=i=>`${MS[i%12]} ${2027+Math.floor(i/12)}`;
export const fmt=n=>"$"+n.toLocaleString("es-AR");
export const secreto=()=>createHash("sha256").update(process.env.TG_TOKEN||"").digest("hex").slice(0,40);
export async function miembros(s){const g=await s.get("cfg/chat");if(!g)return 0;const c=await tg("getChatMemberCount",{chat_id:g});return c.ok?c.result-1:0}
export async function tg(m,b){const r=await fetch(`https://api.telegram.org/bot${process.env.TG_TOKEN}/${m}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(m==="sendMessage"?{link_preview_options:{is_disabled:true},...b}:b)});return r.json()}
export async function grupo(s){const{blobs}=await s.list({prefix:"gm/"});const pr=(await s.get("cfg/presentes",{type:"json"}))||[];const en=[...new Set([...pr,...(await Promise.all(blobs.map(b=>s.get(b.key)))).filter(n=>N.includes(n))])];return{en,faltan:N.filter(n=>!en.includes(n))}}
export async function pagos(s){const o=Object.fromEntries(N.map(n=>[n,[]]));const{blobs}=await s.list({prefix:"p/"});for(const b of blobs){const[,n,i]=b.key.split("/");o[n]?.push(+i)}return o}
export async function estados(s){const o={};await Promise.all(N.map(async n=>{const v=await s.get(n,{type:"json"});o[n]=v&&(Date.now()<REVEAL||v.ts>=REVEAL)?v:null}));return o}
export const GRACIA=3;
export async function mesesPago(s){const o=Object.fromEntries(N.map(n=>[n,[]]));const{blobs}=await s.list({prefix:"p/"});await Promise.all(blobs.map(async b=>{const n=b.key.split("/")[1];const v=await s.get(b.key,{type:"json"});if(o[n]&&v)o[n].push(v.m??mesIdx(new Date(v.ts)))}));return o}
export const racha=(pm,cur)=>{let k=0;for(let i=cur;i>=GRACIA&&!pm.includes(i);i--)k++;return k};
export const proxima=(p,cur)=>{for(let i=0;i<=Math.min(cur,23);i++)if(!p.includes(i))return i;return Math.min(cur+1,23)};
export const quien=t=>(t=(t||"").replace(/\blanzini\b/i,"Cacho").replace(/\bsebas(ti[aá]n)?\b/i,"Gaita").replace(/\b(ariel|jaime)\b/i,"Chente").replace(/\bmauro\b/i,"Gerk").replace(/\bmiki\b/i,"Maikel").replace(/\bfabi[aá]n\b/i,"Fa").replace(/\bmart[ií]n\b/i,"Narigon"),N.find(n=>new RegExp(`\\b${n}\\b`,"i").test(t)));
