"use client"
import {useState,useEffect} from "react"
import Markdown from "react-markdown"
import {CarFront,Database,MessageSquare,Send} from "lucide-react"
type Item={id:string,title:string}
type Doc={archivo:string,fragmento:number,text:string,dim:number,distance:number}
type Msg={role:string,text:string,refs?:Doc[],tools?:string[],members?:string[]}
export default function Dashboard({token,username,onLogout}:{token:string,username:string,role:string,onLogout:()=>void}){
 const [items,list]=useState<Item[]>([]),[docs,files]=useState<Doc[]>([]),[id,select]=useState(""),[msgs,show]=useState<Msg[]>([]),[tab,catalog]=useState(false),[q,write]=useState(""),[busy,wait]=useState(false),[error,warn]=useState("")
 async function api(path:string,method="GET",body?:FormData|URLSearchParams){
  const r=await fetch("http://127.0.0.1:7792/h2r/"+path,{method,body,headers:{Authorization:"Bearer "+token}})
  if(r.status===401)onLogout()
  const data=await r.json().catch(()=>({detail:"Error del servidor"}))
  if(!r.ok)throw Error(typeof data.detail==="string"?data.detail:"Revisa los datos")
  return data
 }
 async function act(f:()=>Promise<void>){wait(true);warn("");try{await f()}catch(e){warn(String(e))}finally{wait(false)}}
 async function open(i:string){show(await api("sessions/"+i));select(i);catalog(false);write("")}
 async function refresh(){list(await api("sessions"));files(await api("documents"))}
 useEffect(()=>{act(refresh)},[])
 const current=items.find(x=>x.id===id)
 return <div className="workspace" aria-busy={busy}><aside><strong><CarFront/> H2R IA</strong><small>ASESORA VEHICULAR · 3 AGENTES</small>
 <button className="primary" onClick={()=>act(async()=>{const s=await api("sessions","POST");await refresh();await open(s.id)})}>＋ Nueva sesión</button>
 <button onClick={()=>act(async()=>{await refresh();catalog(true)})}><Database size={18}/> Base vectorial</button>
 <small>CONVERSACIONES · {items.length}</small>
 {items.map(x=><button key={x.id} className={!tab&&id===x.id?"selected":""} onClick={()=>act(()=>open(x.id))}><MessageSquare size={16}/>{x.title}</button>)}
 <button style={{marginTop:"auto"}} onClick={()=>act(async()=>{await api("logout","POST");onLogout()})}>Salir · {username}</button></aside>
 <section><header><h1>{tab?"Base vectorial":current?.title||"Tus consultas"}</h1>
 {!tab&&current&&<><button disabled={busy} onClick={()=>{const title=prompt("Nombre de la sesión",current.title);if(title)act(async()=>{await api("sessions/"+id,"PATCH",new URLSearchParams({title}));await refresh()})}}>Renombrar</button>
 <button disabled={busy} onClick={()=>{if(confirm("¿Eliminar esta sesión y sus mensajes?"))act(async()=>{await api("sessions/"+id,"DELETE");select("");show([]);await refresh()})}}>Eliminar</button></>}</header>
 {error&&<p role="alert">{error}</p>}
 {busy&&<p>Procesando solicitud…</p>}
 {tab?<><p>ChromaDB persistente · {docs.length} fragmentos · Gemini Embedding 001</p>
 <form onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);act(async()=>{await api("documents","POST",data);await refresh()})}}><input type="file" required name="file" accept=".pdf,.txt"/><button className="primary">Cargar documento</button></form>
 <p>PDF con texto o TXT · 2 MB · 2.000 palabras como máximo</p>
 {docs.map((x,k)=><article key={k}><b>{x.archivo} · Fragmento {x.fragmento} · {x.dim} dimensiones</b><p>{x.text}</p></article>)}</>:<>
 {!msgs.length&&<article><b>¿Qué vehículo quieres conocer?</b><p>{id?"Pregunta por una ficha o simula un financiamiento.":"Crea una sesión o abre una conversación del historial."}</p></article>}
 {msgs.map((m,k)=><article key={k} className={m.role==="Usuario"?"question":""}><b>{m.members?.length ? "Equipo Vehicular H2R → "+m.members.join(" · ") : m.role}</b><Markdown components={{a:({href,children})=><a className="underline" href={href?.startsWith("https://")?href:undefined} target="_blank" rel="noopener noreferrer">{children} {href?.startsWith("https://")?href:""}</a>}} skipHtml allowedElements={["p","strong","ul","li","ol","em","a"]}>{m.text}</Markdown>
 {m.refs?.map(x=><blockquote key={x.archivo}><b>{x.archivo} · Fragmento {x.fragmento} · Distancia {x.distance}</b><p>{x.text}</p></blockquote>)}
 {!!m.tools?.length&&<blockquote>Agno · {m.tools.join(", ")}</blockquote>}</article>)}
 {id&&<form style={{marginTop:"auto"}} onSubmit={e=>{e.preventDefault();if(q.trim()&&!busy)act(async()=>{await api("sessions/"+id+"/runs","POST",new URLSearchParams({message:q}));await open(id)})}}><input placeholder="Escribe tu consulta" value={q} onChange={e=>write(e.target.value)}/><button className="primary" disabled={busy}><Send size={17}/> Enviar</button></form>}</>}
 </section></div>
}


