import React, { useEffect, useState } from 'react';
import IslandWorld from '../components/IslandWorld.jsx';

export default function GamePage() {
  const [event,setEvent] = useState('SUNNY');
  const [count,setCount] = useState(18);
  useEffect(()=>{
    const ws = new WebSocket(`ws://${location.hostname}:3001/ws`);
    ws.onmessage = e => { try { const m=JSON.parse(e.data); if(m.type==='EVENT'){setEvent(m.event); if(m.event==='RESET')setEvent('SUNNY'); if(m.event==='ZOMBIE')setCount(24); if(m.event==='RESET')setCount(18);} } catch{} };
    return ()=>ws.close();
  },[]);
  return <main className="game-screen"><IslandWorld event={event} npcCount={count}/><div className="game-hud"><div className="brand">🌴 NPC ISLAND</div><div className="event-pill">WORLD EVENT · {event}</div></div><div className="game-hint">CAMERA PENGAMAT · NPC BERGERAK OTOMATIS</div></main>;
}