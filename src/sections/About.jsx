import profile from '../data/profile'
export default function About() {
  return (<section id="about"><h2>More than just writing code. I make AI useful.</h2><div className="split about">
    <div><p>I'm {profile.name.split(' ')[0]}, an AI enthusiast who loves finding smarter ways to get things done.</p>
      <p>I'm fascinated by how AI can turn complicated tasks into simple workflows, repetitive work into automation, and everyday ideas into something people can actually use.</p>
      <p>From experimenting with LLMs and designing prompts to building AI assistants, connecting APIs and exploring intelligent automation, I enjoy making technology work smarter.</p>
      <p>I believe the best use of AI isn't just creating something impressive. It's creating something that genuinely makes someone's work easier.</p>
      <p className="motto">Curious mind. AI-powered ideas. Always building something.</p></div>
    <div>
      <div className="card"><h3>{profile.education}</h3><p>{profile.college}</p><p className="muted">Final year. CGPA {profile.cgpa}. Graduating {profile.graduation}.</p></div>
      <ol className="chain flowline" aria-label="How I work">{['Idea', 'AI', 'Automation', 'Useful tool'].map(s => <li key={s}>{s}</li>)}</ol>
      <h3>What interests me</h3>
      <ul className="tags">{['Generative AI and LLMs', 'Prompt Engineering', 'AI Agents and RAG', 'Intelligent Workflow Automation', 'AI-powered Applications', 'Practical AI Product Development'].map(t => <li key={t}>{t}</li>)}</ul>
    </div>
  </div></section>)
}
