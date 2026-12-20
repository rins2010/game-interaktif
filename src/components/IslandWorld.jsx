import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sky, Cloud, Environment, Text } from '@react-three/drei';
import * as THREE from 'three';

function Palm({ position, scale = 1 }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, 1.1, 0]} rotation={[0, 0, -0.08]} castShadow><cylinderGeometry args={[0.09, 0.15, 2.2, 7]} /><meshStandardMaterial color="#8b603b" /></mesh>
    {Array.from({length: 6}, (_, i) => <mesh key={i} position={[Math.sin(i*Math.PI/3)*0.55, 2.15-Math.abs(Math.cos(i*Math.PI/3))*0.12, Math.cos(i*Math.PI/3)*0.55]} rotation={[Math.cos(i*Math.PI/3)*0.5, 0, -Math.sin(i*Math.PI/3)*0.5]} castShadow>
      <coneGeometry args={[0.22, 1.25, 5]} /><meshStandardMaterial color={i%2 ? '#23834c' : '#2e9b59'} />
    </mesh>)}
  </group>;
}
function House({ position, color = '#e8a45c' }) {
  return <group position={position}>
    <mesh position={[0, .55, 0]} castShadow><boxGeometry args={[1.15, 1.05, 1]} /><meshStandardMaterial color={color} /></mesh>
    <mesh position={[0, 1.25, 0]} rotation={[0, Math.PI/4, 0]} castShadow><coneGeometry args={[.9, .8, 4]} /><meshStandardMaterial color="#8c4934" /></mesh>
    <mesh position={[0, .36, .51]}><planeGeometry args={[.28, .58]} /><meshStandardMaterial color="#4a3025" /></mesh>
  </group>;
}
function Person({ index, event }) {
  const group = useRef();
  const [target] = useState(() => new THREE.Vector3((Math.random()-.5)*10, 0, (Math.random()-.5)*8));
  const [speed] = useState(.45 + Math.random()*.35);
  const [phase] = useState(Math.random()*Math.PI*2);
  const color = useMemo(() => ['#f0b45e','#72b7d3','#d98282','#8fc28a','#b39ad9'][index%5], [index]);
  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    if (event === 'FLOOD') target.y = .12;
    else target.y = 0;
    const dx = target.x - group.current.position.x, dz = target.z - group.current.position.z;
    if (Math.hypot(dx,dz) < .35 || Math.random() < .004) {
      target.x = (Math.random()-.5)*10;
      target.z = (Math.random()-.5)*8;
    }
    const dir = new THREE.Vector3(dx,0,dz);
    if (dir.lengthSq() > .001) {
      dir.normalize();
      group.current.position.addScaledVector(dir, speed*delta*(event === 'STORM' ? 1.5 : 1));
      group.current.rotation.y = Math.atan2(dir.x, dir.z);
    }
    group.current.position.y = (event === 'FLOOD' ? .12 : 0) + Math.abs(Math.sin(t*5+phase))*.035;
  });
  return <group ref={group} position={[(index%6-2.5)*1.45,0, (Math.floor(index/6)-1)*1.6]}>
    <mesh position={[0,.28,0]} castShadow><capsuleGeometry args={[.17,.35,4,8]} /><meshStandardMaterial color={color}/></mesh>
    <mesh position={[0,.62,0]} castShadow><sphereGeometry args={[.15,12,10]} /><meshStandardMaterial color="#f2c7a0"/></mesh>
    <mesh position={[-.055,.65,.12]}><sphereGeometry args={[.018,6,6]}/><meshBasicMaterial color="#202020"/></mesh>
    <mesh position={[.055,.65,.12]}><sphereGeometry args={[.018,6,6]}/><meshBasicMaterial color="#202020"/></mesh>
  </group>;
}
function Scene({ event, count }) {
  const isNight = event === 'NIGHT';
  return <>
    <color attach="background" args={[isNight ? '#101d37' : '#8dd8ed']} />
    <fog attach="fog" args={[isNight ? '#17243d' : '#b7e6e8', 18, 42]} />
    <ambientLight intensity={isNight ? .35 : .8} />
    <directionalLight position={[8,14,6]} intensity={isNight ? .55 : 1.5} castShadow shadow-mapSize={[1024,1024]} />
    <Sky sunPosition={isNight ? [0,-1,0] : [5,8,4]} turbidity={8} rayleigh={isNight ? .2 : 1.5} />
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.42,0]} receiveShadow><circleGeometry args={[13,64]}/><meshStandardMaterial color="#e6d39a"/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.52,0]}><circleGeometry args={[18,64]}/><meshStandardMaterial color="#28a9c7" roughness={.3}/></mesh>
    <mesh position={[0,-.12,0]} scale={[1,.28,.78]} receiveShadow><sphereGeometry args={[10,48,32]}/><meshStandardMaterial color="#66b85d" /></mesh>
    {Array.from({length: 13},(_,i)=><Palm key={i} position={[Math.sin(i*2.4)*8.3,.1,Math.cos(i*2.4)*6.5]} scale={.8+(i%3)*.12}/>)}
    <House position={[-3,.15,-2]} /><House position={[3,.15,-2.5]} color="#d8bd82"/><House position={[0,.15,3]} color="#e1a2a0"/>
    {Array.from({length: count},(_,i)=><Person key={i} index={i} event={event}/>)}
    {event === 'RAIN' || event === 'STORM' ? <Cloud position={[0,7,0]} opacity={.85} speed={.2} /> : null}
    {event === 'SNOW' ? <Snow /> : null}
    {event === 'METEOR' ? <Meteor /> : null}
    {event === 'FLOOD' ? <mesh position={[0,-.05,0]} scale={[10,.08,8]}><boxGeometry/><meshStandardMaterial color="#369bd0" transparent opacity={.45}/></mesh> : null}
    {event === 'ZOMBIE' ? <Text position={[0,3,0]} fontSize={.5} color="#d8f0bd" outlineWidth={.025} outlineColor="#172b1b">ZOMBIE EVENT!</Text> : null}
    <Environment preset="sunset" />
    <OrbitControls target={[0,1,0]} maxPolarAngle={Math.PI/2.05} minDistance={8} maxDistance={25} />
  </>;
}
function Snow() {
  const ref = useRef();
  const points = useMemo(()=>Array.from({length:350},()=>[(Math.random()-.5)*22,Math.random()*10,(Math.random()-.5)*22]).flat(),[]);
  useFrame((_,d)=>{if(ref.current){ref.current.rotation.y += d*.025; ref.current.position.y -= d*.35; if(ref.current.position.y < -2) ref.current.position.y=0;}});
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" count={points.length/3} array={new Float32Array(points)} itemSize={3}/></bufferGeometry><pointsMaterial color="white" size={.07}/></points>;
}
function Meteor() {
  const ref=useRef();
  useFrame((_,d)=>{if(ref.current){ref.current.position.x-=d*2.5;ref.current.position.y-=d*2.8;if(ref.current.position.y<-.2){ref.current.position.set(6,9,-2);}}});
  return <mesh ref={ref} position={[6,9,-2]}><sphereGeometry args={[.32,12,12]}/><meshStandardMaterial color="#ff8a3d" emissive="#ff4b16" emissiveIntensity={2}/></mesh>;
}
export default function IslandWorld({ event='SUNNY', npcCount=18 }) {
  return <Canvas shadows camera={{position:[12,11,15],fov:48}}>
    <Scene event={event} count={npcCount}/>
  </Canvas>;
}