import Scene3D from '../components3d/Scene3D'
import { Resume } from '../components/Navbar'
import profile from '../data/profile'
export default function Hero() {
  return (<section id="home" className="split hero">
    <div>
      {profile.availability && <p className="status">{profile.availability}</p>}
      <h1>Building intelligent experiences with AI.</h1>
      <p>I'm Samruddhi, an AI-focused developer exploring Generative AI, intelligent automation and practical product development. I build solutions that solve real problems, automate repetitive work and make information easier to reach.</p>
      <ul className="tags">{['Generative AI', 'Prompt Engineering', 'RAG', 'AI Agents', 'AI/ML', 'Automation'].map(t => <li key={t}>{t}</li>)}</ul>
      <p className="row"><a className="btn" href="#projects">Explore my work</a><Resume href={profile.resume} /></p>
    </div>
    <Scene3D />
  </section>)
}
