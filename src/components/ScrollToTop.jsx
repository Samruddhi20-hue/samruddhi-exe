import { useEffect, useState } from 'react'
export default function ScrollToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return show && <button className="btn top" onClick={() => window.scrollTo({ top: 0 })}>Back to top</button>
}
