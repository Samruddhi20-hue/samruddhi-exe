import { useEffect } from 'react'
export default function useScrollAnimation() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -10%' })
    document.querySelectorAll('section:not(.hero) h2, .about > *, .job, .project, .skill, .contacts').forEach(el => { el.classList.add('reveal'); io.observe(el) })
    return () => io.disconnect()
  }, [])
}
