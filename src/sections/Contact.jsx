import profile from '../data/profile'
import Icon from '../components/Icon'
import { Resume } from '../components/Navbar'
const digits = v => v.replace(/\D/g, '')
export default function Contact() {
  const { linkedin, github, email, phone, whatsapp } = profile
  const items = [
    linkedin && ['linkedin', 'LinkedIn', linkedin.replace('https://www.', '').replace(/\/$/, ''), linkedin],
    email && ['mail', 'Email', email, 'mailto:' + email],
    phone && ['phone', 'Phone', phone, 'tel:+' + digits(phone)],
    whatsapp && ['chat', 'WhatsApp', whatsapp, 'https://wa.me/' + digits(whatsapp)],
    github && ['github', 'GitHub', github.replace('https://', ''), github],
  ].filter(Boolean)
  return (<section id="contact"><h2>Have an interesting idea? Let's talk.</h2>
    <p className="lead">Got an interesting AI idea, a problem that needs a smarter solution, or an opportunity to build something meaningful? I'd love to hear about it.</p>
    <p className="lead">And if something I've built caught your attention, don't hesitate to reach out. Let's make something useful together.</p>
    <ul className="contacts">{items.map(([icon, label, value, href]) => <li key={label}><a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}><Icon n={icon} /><span><b>{label}</b>{value}</span></a></li>)}</ul>
    <h3>Liked what you saw? Let's put AI to work.</h3>
    <p className="row">{phone && <a className="btn" href={'tel:+' + digits(phone)}>Call Me / Let's Connect</a>}{email && <a className="btn alt" href={'mailto:' + email}>Email Me</a>}<Resume href={profile.resume} /></p>
  </section>)
}
