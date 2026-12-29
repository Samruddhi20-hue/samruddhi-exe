import { useState } from 'react'
import useActiveSection from '../hooks/useActiveSection'
const links = [['home', 'Home'], ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['skills', 'Skills'], ['contact', "Let's talk"]]
export function Resume({ href }) {
  return href && <a className="btn resume" href={href} target="_blank" rel="noopener noreferrer" aria-label="View my resume (PDF, opens in a new tab)">View My Resume ↗</a>
}
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(links.map(l => l[0]))
  return (<header className="nav" onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
    <div className="progress" aria-hidden="true" />
    <div className="bar"><a className="logo" href="#home">SAMRUDDHI.EXE</a>
      <button className="burger btn alt" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="menu" className={open ? 'open' : ''} aria-label="Main">{links.map(([id, t]) => <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t}</a>)}</nav></div></header>)
}
