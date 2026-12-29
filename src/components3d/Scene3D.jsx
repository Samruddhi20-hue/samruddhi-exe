import { lazy, Suspense, useEffect, useRef, useState } from 'react'
const HeroScene = lazy(() => import('./HeroScene'))
const lite = () => window.matchMedia('(max-width: 760px), (prefers-reduced-motion: reduce)').matches || !document.createElement('canvas').getContext('webgl2')
const img = <img src="/assets/images/hero/developer.png" alt="Low-poly young woman with long curly hair working on a laptop among AI tools" />
export default function Scene3D() {
  const ref = useRef(null)
  const [isLite] = useState(lite)
  const [seen, setSeen] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <figure ref={ref} className="herobox">{isLite ? img : <Suspense fallback={img}><HeroScene active={seen} /></Suspense>}</figure>
}
