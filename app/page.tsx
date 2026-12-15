import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import CyberJourney from '../components/CyberJourney';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Activities from '../components/Activities';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

// The page is just the sections, in order. To reorder them, move a line.
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <CyberJourney />
        <Projects />
        <Skills />
        <Education />
        <Activities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
