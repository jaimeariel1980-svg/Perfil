import Anthropic from "@anthropic-ai/sdk";
import { tg,fmt } from "./common.mjs";
export const ALIAS="riosabor2028",CVU="3840200500000013465900";
export async function leer(m){try{const f=m.photo?m.photo[m.photo.length-1]:m.document;if(!f||f.file_size>8e6)return{err:"sin archivo o muy grande"};
const g=await tg("getFile",{file_id:f.file_id});if(!g.ok)return{err:"getFile "+JSON.stringify(g).slice(0,100)};const r=await fetch(`https://api.telegram.org/file/bot${process.env.TG_TOKEN}/${g.result.file_path}`);if(!r.ok)return{err:"descarga "+r.status};
const b64=Buffer.from(await r.arrayBuffer()).toString("base64"),pdf=/pdf/i.test(m.document?.mime_type||"")||/\.pdf$/i.test(g.result.file_path);
const mt=pdf?"application/pdf":/\.png$/i.test(g.result.file_path)?"image/png":"image/jpeg";
const blk=pdf?{type:"document",source:{type:"base64",media_type:mt,data:b64}}:{type:"image",source:{type:"base64",media_type:mt,data:b64}};
const c=new Anthropic({timeout:7000,maxRetries:0});
const x=await c.messages.create({model:"claude-haiku-5-5",max_tokens:1500,thinking:{type:"disabled"},output_config:{effort:"low"},messages:[{role:"user",content:[blk,{type:"text",text:'Es (o no) un comprobante de transferencia argentino. Respondé SOLO un JSON: {"es":true|false,"monto":número en pesos sin puntos o null,"alias":"alias o CBU/CVU de destino tal cual figura (si figuran ambos, poné los dos separados por espacio)" o null,"destino":"nombre del destinatario" o null,"origen":"nombre de quien transfiere" o null,"fecha":"AAAA-MM-DD" o null}'}]}]});
if(x.stop_reason==="refusal")return{err:"refusal"};const t=x.content.filter(b=>b.type==="text").map(b=>b.text).join("");if(!t.includes("{"))return{err:"sin texto ("+x.stop_reason+")"};const j=JSON.parse(t.slice(t.indexOf("{"),t.lastIndexOf("}")+1));return j}catch(e){console.log("leer",e?.message);return{err:String(e?.message||e).slice(0,160)}}}
export function resumen(j,cuota){if(!j||j.err)return "No pude leerlo bien, lo reviso a ojo Chente.";if(!j.es)return "⚠️ Esto no parece un comprobante de transferencia.";
const p=[`Leí: ${j.monto?fmt(j.monto):"monto ?"}${j.alias?` → ${j.alias}`:""}${j.fecha?` · ${j.fecha.split("-").reverse().join("/")}`:""}${j.origen?` · de ${j.origen}`:""}`];
const dst=((j.alias||"")+" "+(j.destino||"")).replace(/[\s-]/g,"");if(j.alias&&!new RegExp(ALIAS,"i").test(dst)&&!dst.includes(CVU))p.push(`⚠️ No es al alias ${ALIAS}.`);
if(j.monto&&cuota&&j.monto!==cuota)p.push(`⚠️ La cuota es ${fmt(cuota)}${j.monto<cuota?" (falta plata)":" (sobra)"}.`);const r=a=>a[Math.floor(Math.random()*a.length)];p.push(p.length>1?r(["Revisalo, que así Río no se paga solo 👀","Mmm, acá algo no cierra 🧐","Ojo, no me hagas quedar mal con Chente 🦜"]):r(["Vamoooo! 🍺","Messirve 🍺","Joya, anotado en la cabeza 👌","Bien ahí! 🙌","Esa, genio! 🌴","Vamoooo! Uno menos para Río 🌴","Impecable, así da gusto 🍺","Eso, ya estás más cerca de la caipirinha 🍹","Un aplauso, no sos pollera 👏","Así se hace, Río te espera 🌴"]));return p.join("\n")}
