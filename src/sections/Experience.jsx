import list from '../data/experience'
import profile from '../data/profile'
import Icon from '../components/Icon'
export default function Experience() {
  return (<section id="experience"><h2>Where I've worked.</h2>
    {list.map(e => (<article className="job" key={e.company}>
      <div className="jobhead"><Icon n={e.icon} /><div><h3>{e.company}</h3><p>{e.role}</p><p className="muted">{e.duration}<br />{e.place}</p></div></div>
      <details><summary className="btn alt">See my contribution</summary>
        <div className="panel">
          <p>{e.overview}</p>
          {e.image && <img src={e.image} alt="Low-poly farm illustration for KrishiSetu AI" loading="lazy" />}
          <ol>{e.work.map(w => <li key={w}>{w}</li>)}</ol>
          <ul className="tags">{e.stack.map(t => <li key={t}>{t}</li>)}</ul>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">See my LinkedIn profile</a>
        </div></details>
    </article>))}
  </section>)
}
