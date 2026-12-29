import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const ModelViewer = lazy(() => import('./ModelViewer'))
const lite = () => window.matchMedia('(max-width: 760px), (prefers-reduced-motion: reduce)').matches
  || !document.createElement('canvas').getContext('webgl2')

class Safe extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <>{this.props.fallback}<p role="alert">The 3D view couldn't load. Reload the page to try again.</p></> : this.props.children }
}

export default function SceneStage({ slug, title, steps, first = 0 }) {
  const ref = useRef(null)
  const [isLite] = useState(lite)
  const [tapped, setTapped] = useState(false)
  const [near, setNear] = useState(false)
  const [stage, setStage] = useState(first)
  useEffect(() => {
    // mount the canvas only while on screen, so scenes do not run together
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting))
    io.observe(ref.current)
    const st = isLite ? null : ScrollTrigger.create({
      trigger: ref.current, start: 'top 75%', end: 'center 40%',
      onUpdate: s => setStage(first + Math.round(s.progress * (steps.length - 1))),
    })
    return () => { io.disconnect(); st?.kill() }
  }, [isLite, first, steps.length])
  const img = <img src={`/assets/images/scenes/${slug}.png`} alt={`${title} 3D scene`} loading="lazy" />
  return (<figure className="stage">
    <div ref={ref} className="view">
      {!near || (isLite && !tapped) ? img : <Safe fallback={img}><Suspense fallback={<div className="loading">{img}<span role="status">Loading 3D view</span></div>}><ModelViewer url={`/assets/models/${slug}-scene.glb`} stage={stage} /></Suspense></Safe>}
    </div>
    <div className="row">{isLite && !tapped ? <button className="btn alt" onClick={() => setTapped(true)}>Explore in 3D</button>
      : steps.map((s, i) => <button key={s} className={'btn' + (stage === first + i ? '' : ' alt')} aria-pressed={stage === first + i} onClick={() => setStage(first + i)}>{s}</button>)}</div>
    <figcaption className="muted">Illustrative simulation, not live processing.</figcaption>
  </figure>)
}
