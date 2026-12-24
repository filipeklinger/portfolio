import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Journey from '../components/Journey';
import Navbar from '../components/Navbar';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import type { Project } from '../data/projects';

interface HomeProps {
  selected: Project | null;
  onOpenProject: (project: Project) => void;
  onCloseProject: () => void;
}

export default function Home({ selected, onOpenProject, onCloseProject }: HomeProps) {
  return (
    <div className="bg-slate-900 text-slate-100 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Journey />
        <Projects selected={selected} onOpen={onOpenProject} onClose={onCloseProject} />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
