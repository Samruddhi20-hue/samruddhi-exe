import { useRef } from 'react'
import Icon from './Icon'
export default function ProjectCard({ p, Scene }) {
  const ref = useRef(null)
  const close = () => {
    const el = ref.current
    el.classList.add('closing')
    setTimeout(() => { el.classList.remove('closing'); el.close() }, 180)
  }
  return (<article className="project split">
    <Scene />
    <div><h3>{p.title}</h3><p>{p.overview}</p>
      <ul className="tags">{p.top.map(t => <li key={t}>{t}</li>)}</ul>
      <button className="btn" onClick={() => ref.current.showModal()}>View project</button></div>
    <dialog ref={ref} aria-labelledby={p.slug} onCancel={e => { e.preventDefault(); close() }} onClick={e => e.target === ref.current && close()}>
      <div className="sheet">
        <button className="btn alt close" onClick={close}>Close</button>
        <h3 id={p.slug}>{p.title}</h3><p>{p.overview}</p>
        {p.note && <p className="note">{p.note}</p>}
        <h4>How it works</h4>
        <ol className="chain">{p.chain.map(c => <li key={c}>{c}</li>)}</ol>
        <ol className="steps">{p.steps.map(([icon, title, text], i) => <li key={title}><Icon n={icon} /><div><b>{i + 1}. {title}</b><p>{text}</p></div></li>)}</ol>
        <h4>Technologies used</h4><ul className="tags">{p.stack.split(', ').map(t => <li key={t}>{t}</li>)}</ul>
        <h4>My contribution</h4><p>{p.mine}</p>
      </div>
    </dialog>
  </article>)
}
