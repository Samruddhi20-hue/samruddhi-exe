import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { CanvasTexture, Quaternion, SRGBColorSpace, Vector3 } from 'three'
const skin = '#a9714d', hair = '#2b1b16', clay = '#b86f52', sage = '#78836D', cream = '#f1eadc', beige = '#d8cbb5', wood = '#b99873', dark = '#45463f'
const M = ({ c }) => <meshStandardMaterial color={c} flatShading roughness={0.85} />
const B = ({ p, s, c, r }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><M c={c} /></mesh>
const S = ({ p, r, c, s, d = 1 }) => <mesh position={p} scale={s} castShadow><icosahedronGeometry args={[r, d]} /><M c={c} /></mesh>
const C = ({ p, a, c, r }) => <mesh position={p} rotation={r} castShadow><cylinderGeometry args={a} /><M c={c} /></mesh>

// long curly hair: strands of small offset curls around the back and sides of the head
const curls = []
for (let strand = 0; strand < 13; strand++) {
  const a = Math.PI * (0.6 + strand / 12 * 0.85)
  for (let i = 0; i < 11; i++) {
    const wide = 0.33 + Math.min(i, 5) * 0.025
    curls.push([Math.cos(a) * wide + Math.sin(i * 2.3 + strand) * 0.06, 2.6 - i * 0.145, Math.sin(a) * wide + Math.cos(i * 2.3 + strand) * 0.06])
  }
}
for (let i = 0; i < 24; i++) { const a = i * 2.4, h = i / 24; curls.push([Math.cos(a) * 0.3 * (1 - h * h) - 0.12, 2.58 + h * 0.32, Math.sin(a) * 0.33 * (1 - h * h)]) }

function Tag({ text, p, i }) {
  const ref = useRef()
  const map = useMemo(() => {
    const c = Object.assign(document.createElement('canvas'), { width: 256, height: 80 }), g = c.getContext('2d')
    g.fillStyle = '#fffdf8'; g.fillRect(0, 0, 256, 80); g.fillStyle = sage; g.fillRect(0, 0, 10, 80)
    g.fillStyle = '#252522'; g.font = '600 30px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 133, 42)
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t
  }, [text])
  useFrame(({ clock }) => { ref.current.position.y = p[1] + Math.sin(clock.elapsedTime + i) * 0.07 })
  return <sprite ref={ref} position={p} scale={[1.15, 0.36, 1]}><spriteMaterial map={map} toneMapped={false} /></sprite>
}

function World() {
  const world = useRef(), body = useRef(), head = useRef(), hands = useRef([]), nodes = useRef()
  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime, w = world.current
    const grow = 1 - Math.pow(1 - Math.min(t / 1.2, 1), 3)
    w.scale.setScalar(0.85 + grow * 0.15); w.position.y = -1.65 - (1 - grow) * 0.5
    w.rotation.y += (pointer.x * 0.12 - w.rotation.y) * 0.05
    body.current.position.y = Math.sin(t * 1.4) * 0.012
    head.current.rotation.z = Math.sin(t * 0.7) * 0.04
    hands.current.forEach((h, i) => { h.position.y = 1.5 + Math.max(0, Math.sin(t * 11 + i * 2.6)) * 0.05 })
    nodes.current.rotation.y = t * 0.3; nodes.current.position.y = 3 + Math.sin(t) * 0.08
  })
  return (<group ref={world}>
    <B p={[0, -0.15, 0]} s={[5, 0.3, 4]} c={beige} /><B p={[-2.45, 1.6, 0]} s={[0.1, 3.5, 4]} c={cream} /><B p={[0, 1.6, -1.95]} s={[5, 3.5, 0.1]} c="#e6dcca" />
    <C p={[0, 0.02, 0.2]} a={[1.9, 1.9, 0.03, 10]} c="#a7ad97" />
    {/* chair */}
    <B p={[-0.95, 0.9, 0]} s={[0.85, 0.16, 0.9]} c={sage} /><B p={[-1.45, 1.55, 0]} s={[0.14, 1.2, 0.85]} c={sage} /><C p={[-0.95, 0.45, 0]} a={[0.08, 0.08, 0.8, 8]} c={dark} /><C p={[-0.95, 0.08, 0]} a={[0.5, 0.55, 0.1, 6]} c={dark} />
    <group ref={body}>
      {[-0.2, 0.2].map(z => <group key={z}><B p={[-0.55, 1.08, z]} s={[0.85, 0.24, 0.27]} c={dark} /><B p={[-0.2, 0.6, z]} s={[0.23, 0.9, 0.25]} c={dark} /><B p={[-0.08, 0.12, z]} s={[0.46, 0.18, 0.28]} c={cream} /></group>)}
      <C p={[-0.95, 1.55, 0]} a={[0.3, 0.27, 0.85, 8]} c={clay} />
      {[-0.36, 0.36].map((z, i) => <group key={z}>
        <B p={[-0.8, 1.68, z]} s={[0.19, 0.55, 0.19]} r={[0, 0, 0.5]} c={clay} /><B p={[-0.37, 1.49, z * 0.85]} s={[0.65, 0.14, 0.14]} c={skin} />
        <group ref={el => (hands.current[i] = el)} position={[0.02, 1.5, z * 0.75]}><S p={[0, 0, 0]} r={0.1} s={[1.3, 0.6, 1]} c={skin} /></group>
      </group>)}
      <C p={[-0.93, 2.05, 0]} a={[0.1, 0.1, 0.2, 8]} c={skin} />
      <group ref={head}>
        <S p={[-0.9, 2.37, 0]} r={0.32} s={[1, 1.12, 0.95]} c={skin} d={2} />
        {[-0.11, 0.11].map(z => <S key={z} p={[-0.595, 2.4, z]} r={0.035} c={hair} />)}
        <B p={[-0.59, 2.23, 0]} s={[0.03, 0.035, 0.13]} c="#8d4a3d" />
        <group position={[-0.95, 0, 0]}>{curls.map((p, i) => <S key={i} p={p} r={0.115 + (i % 3) * 0.015} c={i % 4 ? hair : '#3b251d'} d={0} />)}</group>
      </group>
    </group>
    {/* desk, laptop, monitor */}
    <B p={[0.75, 1.3, 0]} s={[1.9, 0.12, 2.6]} c={wood} />{[[-0.05, -1.15], [1.55, -1.15], [-0.05, 1.15], [1.55, 1.15]].map(([x, z]) => <B key={x + ',' + z} p={[x, 0.65, z]} s={[0.1, 1.3, 0.1]} c={dark} />)}
    <B p={[0.25, 1.39, 0]} s={[0.65, 0.06, 0.85]} c="#c9c6bd" /><B p={[0.68, 1.68, 0]} s={[0.05, 0.6, 0.85]} r={[0, 0, -0.2]} c={dark} />
    <B p={[1.1, 1.95, -0.95]} s={[0.95, 0.7, 0.07]} c={dark} /><B p={[1.1, 1.55, -0.98]} s={[0.1, 0.35, 0.08]} c={dark} />
    {[0.17, 0, -0.17].map((y, i) => <B key={y} p={[1.02 + i * 0.05, 1.95 + y, -0.9]} s={[0.65 - i * 0.14, 0.07, 0.02]} c={[cream, '#a7ad97', clay][i]} />)}
    {/* books, mug, plants */}
    {[sage, cream, clay].map((c, i) => <B key={c} p={[1.25, 1.42 + i * 0.11, 0.8]} s={[0.55 - i * 0.06, 0.1, 0.4]} c={c} />)}
    <C p={[0.3, 1.49, 0.9]} a={[0.11, 0.09, 0.24, 8]} c={cream} />
    {[[1.9, 0.25, 1.4, 1], [-1.95, 0.25, -1.4, 1.2]].map(([x, y, z, k]) => <group key={x} position={[x, y, z]} scale={k}><C p={[0, 0, 0]} a={[0.25, 0.18, 0.45, 8]} c={clay} /><S p={[0, 0.55, 0]} r={0.4} c={sage} d={0} /><S p={[0.1, 0.9, 0]} r={0.25} c="#909b83" d={0} /></group>)}
    {/* connected nodes: agents and RAG */}
    <group ref={nodes} position={[0.2, 3, -0.8]}>{[[0.42, 0.1, 0], [-0.3, 0.3, 0.2], [-0.15, -0.3, -0.25]].map(p => {
      const len = Math.hypot(...p)
      return <group key={p[0]}><S p={p} r={0.1} c={sage} d={0} /><mesh position={p.map(v => v / 2)} quaternion={new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), new Vector3(...p).normalize())}><boxGeometry args={[0.02, 0.02, len]} /><M c={dark} /></mesh></group>
    })}<S p={[0, 0, 0]} r={0.17} c={clay} d={0} /></group>
    {[['Generative AI', [-1.7, 3.35, -0.6]], ['Prompts', [-0.7, 3.65, -1.3]], ['RAG', [1.25, 3.4, -1.1]], ['AI agents', [1.7, 3.05, -0.3]], ['ML', [-1.95, 2.55, 0.7]], ['Automation', [-1.5, 1, 1.7]]].map(([t, p], i) => <Tag key={t} text={t} p={p} i={i} />)}
  </group>)
}

export default function HeroScene({ active }) {
  return (<Canvas shadows orthographic frameloop={active ? 'always' : 'never'} dpr={[1, 1.5]} gl={{ preserveDrawingBuffer: true }}
    camera={{ position: [9, 6.5, 8], zoom: 80 }} onCreated={({ camera }) => camera.lookAt(0, 0, 0)}>
    <Fit /><hemisphereLight args={['#fff8ec', '#9b8b74', 1.8]} /><directionalLight position={[3, 8, 5]} intensity={1.5} castShadow shadow-mapSize={[1024, 1024]} />
    <World />
  </Canvas>)
}
function Fit() {
  useFrame(({ camera, size }) => {
    const zoom = size.width / 6.6
    if (camera.zoom !== zoom) { camera.zoom = zoom; camera.updateProjectionMatrix() }
  })
  return null
}
