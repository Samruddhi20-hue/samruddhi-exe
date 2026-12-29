import list from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import KrishiSetuScene from '../components3d/KrishiSetuScene'
import CtrlVoiceScene from '../components3d/CtrlVoiceScene'
import AdPersonalizationScene from '../components3d/AdPersonalizationScene'
const scenes = { krishisetu: KrishiSetuScene, 'ctrl-voice': CtrlVoiceScene, 'ad-personalization': AdPersonalizationScene }
export default function Projects() {
  return (<section id="projects"><h2>Things I've built.</h2>{list.map(p => <ProjectCard key={p.slug} p={p} Scene={scenes[p.slug]} />)}</section>)
}
