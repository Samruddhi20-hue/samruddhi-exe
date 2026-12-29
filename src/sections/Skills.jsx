import skills from '../data/skills'
export default function Skills() {
  return (<section id="skills"><h2>My toolkit.</h2><div className="grid three">
    {Object.entries(skills).map(([group, items]) => <div className="skill" key={group}><h3>{group}</h3><ul className="tags">{items.map(s => <li key={s}>{s}</li>)}</ul></div>)}
  </div></section>)
}
