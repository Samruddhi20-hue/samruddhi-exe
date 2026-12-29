import { useEffect, useState } from 'react'
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join()
  useEffect(() => {
    const onScroll = () => {
      const list = key.split(',')
      const end = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      setActive(end ? list.at(-1) : list.filter(id => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * 0.35).at(-1) || list[0])
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [key])
  return active
}
