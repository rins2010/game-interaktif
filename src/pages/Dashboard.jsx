import React, { useEffect, useRef, useState } from 'react';
import { Activity, CloudRain, Moon, Sun, Snowflake, Flame, Waves, RotateCcw, Radio, Users, ExternalLink } from 'lucide-react';

const events = [
  {id:'RAIN',label:'Hujan',icon:CloudRain,desc:'NPC mencari tempat berteduh'},
  {id:'STORM',label:'Badai',icon:Waves,desc:'Angin kencang dan awan gelap'},
  {id:'NIGHT',label:'Malam',icon:Moon,desc:'Pulau berubah menjadi malam'},
  {id:'SUNNY',label:'Cerah',icon:Sun,desc:'Cuaca kembali cerah'},
  {id:'SNOW',label:'Salju',icon:Snowflake,desc:'Salju turun di pulau'},
  {id:'METEOR',label:'Meteor',icon:Flame,desc:'Meteor kartun melintas'},
  {id:'FLOOD',label:'Banjir',icon:Waves,desc:'Air naik di sekitar pulau'},
  {id:'ZOMBIE',label:'Zombie',icon:Users,desc:'Mode zombie aktif'},
  {id:'RESET',label:'Reset dunia',icon:RotateCcw,desc:'Kembalikan kondisi awal'}
];
export default function Dashboard(){
  const ws=useRef(null);
  const [connected,setConnected]=useState(false);
  const [active,setActive]=useState('SUNNY');
  const [logs,setLogs]=useState([]);
  const [comment,setComment]=useState('');
  useEffect(()=>{
    const socket=new WebSocket(`ws://${location.hostname}:3001/ws`); ws.current=socket;
    socket.onopen=()=>setConnected(true); socket.onclose=()=>setConnected(false);
    socket.onmessage=e=>{try{const m=JSON.parse(e.data);if(m.type==='EVENT'){setActive(m.event);setLogs(old=>[{event:m.event,source:m.source,at:new Date().toLocaleTimeString('id-ID')},...old].slice(0,12));}}catch{}};
    return()=>socket.close();
  },[]);
  const send=(event,source='dashboard')=>{if(ws.current?.readyState===1)ws.current.send(JSON.stringify({type:'EVENT',event,source,username:source==='simulator'?'Penonton':''}));};
  const simulate=()=>{const match=comment.trim().toUpperCase().match(/^(RAIN|STORM|NIGHT|SUNNY|SNOW|METEOR|FLOOD|ZOMBIE|RESET)$/);if(match){send(match[1],'simulator');setComment('');}else{setLogs(old=>[{event:'Komentar tidak dikenali',source:'simulator',at:new Date().toLocaleTimeString('id-ID')},...old].slice(0,12));}};
  return <div className="dashboard">
    <aside className="sidebar"><div className="logo">🌴 <span>NPC ISLAND</span></div><div className="side-label">CONTROL CENTER</div><div className="side-active"><Activity size={17}/> Dashboard</div><div className="side-foot">CHAT CONTROLS<br/>THE WORLD · v0.1</div></aside>
    <section className="main-panel">
      <header className="topbar"><div><div className="eyebrow">WORLD MANAGEMENT</div><h1>Island Control</h1></div><div className={`connection ${connected?'online':''}`}><span/> {connected?'SERVER TERHUBUNG':'MENGHUBUNGKAN...'}</div></header>
      <div className="stats"><div className="stat"><Users/><div><strong>18</strong><span>NPC DI PULAU</span></div></div><div className="stat"><Activity/><div><strong>{active}</strong><span>EVENT AKTIF</span></div></div><div className="stat"><Radio/><div><strong>SIMULATOR</strong><span>MODE INPUT</span></div></div></div>
      <div className="section-head"><div><h2>World Events</h2><p>Pilih event untuk mengubah kondisi pulau secara langsung.</p></div><a href="/game" target="_blank" rel="noreferrer">Lihat dunia <ExternalLink size={14}/></a></div>
      <div className="event-grid">{events.map(({id,label,icon:Icon,desc})=><button className={`event-card ${active===id?'selected':''}`} key={id} onClick={()=>send(id)}><div className="event-icon"><Icon size={20}/></div><b>{label}</b><small>{desc}</small></button>)}</div>
      <div className="lower-grid"><div className="panel-card"><h3><Radio size={17}/> LIVE CHAT SIMULATOR</h3><p>Uji perintah seolah-olah berasal dari komentar penonton.</p><div className="sim-row"><input value={comment} onChange={e=>setComment(e.target.value)} onKeyDown={e=>e.key==='Enter'&&simulate()} placeholder="Contoh: RAIN"/><button onClick={simulate}>Kirim</button></div><small className="muted">Perintah: RAIN, STORM, NIGHT, SUNNY, SNOW, METEOR, FLOOD, ZOMBIE, RESET</small></div>
      <div className="panel-card"><h3><Activity size={17}/> EVENT ACTIVITY</h3><div className="logs">{logs.length?logs.map((l,i)=><div className="log" key={i}><span className="log-dot"/><b>{l.event}</b><small>{l.source} · {l.at}</small></div>):<div className="empty">Belum ada event. Coba tekan salah satu tombol.</div>}</div></div></div>
      <footer>NPC ISLAND SIMULATION · LOCAL DEVELOPMENT BUILD</footer>
    </section>
  </div>;
}