import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FlowArt, { FlowSection } from './components/ui/story-scroll';

const Expertise = lazy(() => import('./components/Expertise'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Footer = lazy(() => import('./components/Footer'));

const SectionFallback = () => <div className="min-h-screen w-full" aria-hidden="true" />;

function App() {
  return (
    <div className="min-h-screen bg-offwhite text-primary">
      <Navbar />
      <FlowArt aria-label="Adzril Ilham Ramadhan Portfolio Story">
        <FlowSection id="about" aria-label="01 — About Me" style={{ backgroundColor: '#E8E8E8', color: '#0F172A' }}>
          <Hero />
        </FlowSection>

        <FlowSection id="expertise" aria-label="02 — Area of Expertise" style={{ backgroundColor: '#1351AA', color: '#E8E8E8' }}>
          <Suspense fallback={<SectionFallback />}>
            <Expertise />
          </Suspense>
        </FlowSection>

        <FlowSection id="skills" aria-label="03 — Tech Stack & Workflow" style={{ backgroundColor: '#E8E8E8', color: '#1351AA' }}>
          <Suspense fallback={<SectionFallback />}>
            <Skills />
          </Suspense>
        </FlowSection>

        <FlowSection id="projects" aria-label="04 — Featured Projects" style={{ backgroundColor: '#1351AA', color: '#E8E8E8' }}>
          <Suspense fallback={<SectionFallback />}>
            <Projects />
          </Suspense>
        </FlowSection>

        <FlowSection id="experience" aria-label="05 — Education & Experience" style={{ backgroundColor: '#E8E8E8', color: '#0F172A' }}>
          <Suspense fallback={<SectionFallback />}>
            <Experience />
          </Suspense>
        </FlowSection>

        <FlowSection id="contact" aria-label="06 — Let's Connect" style={{ backgroundColor: '#1351AA', color: '#E8E8E8' }}>
          <Suspense fallback={<SectionFallback />}>
            <Footer />
          </Suspense>
        </FlowSection>
      </FlowArt>
    </div>
  );
}

export default App;
