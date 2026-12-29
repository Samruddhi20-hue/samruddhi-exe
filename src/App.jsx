import ScrollToTop from './components/ScrollToTop'
import useScrollAnimation from './hooks/useScrollAnimation'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
export default function App() {
  useScrollAnimation()
  return (<><Navbar /><main><Hero /><About /><Experience /><Projects /><Skills /><Contact /></main>
    <footer>© 2026 Samruddhi Pandit</footer><ScrollToTop /></>)
}
