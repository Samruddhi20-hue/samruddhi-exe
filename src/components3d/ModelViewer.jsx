import { Suspense, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'

function Model({ url, stage }) {
  const { scene } = useGLTF(url)
  useEffect(() => {
    scene.traverse(o => { if (o.userData.x === undefined) o.userData.x = o.position.x })
  }, [scene])
  useFrame(({ clock, pointer, camera, size }) => {
    const t = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : clock.elapsedTime
    scene.children.forEach(o => {
      const m = /^v(\d)(\d)_/.exec(o.name)
      if (!m) return
      o.visible = stage >= +m[1] && stage <= +m[2]
      if (o.name.includes('wave')) o.scale.y = 1 + Math.sin(t * 6 + o.position.x * 20) * 0.35
      if (o.name.includes('person')) o.position.x += (o.userData.x - (stage ? 0 : 1.6) - o.position.x) * 0.06
      if (o.name.includes('rain')) o.scale.y = 1 + Math.sin(t * 5 + o.position.x * 9) * 0.3
    })
    camera.position.x += (10 + pointer.x * 1.5 - camera.position.x) * 0.05
    camera.lookAt(0, 0.8, 0)
    const zoom = size.width / 12
    if (camera.zoom !== zoom) { camera.zoom = zoom; camera.updateProjectionMatrix() }
  })
  return <primitive object={scene} />
}

export default function ModelViewer({ url, stage }) {
  return (<Canvas orthographic dpr={[1, 1.5]} camera={{ position: [10, 11, 14], zoom: 60 }}>
    <hemisphereLight args={['#fffaf0', '#8a7d6a', 1.7]} />
    <directionalLight position={[4, 9, 6]} intensity={1.4} />
    <Suspense fallback={null}><Model url={url} stage={stage} /></Suspense>
  </Canvas>)
}
