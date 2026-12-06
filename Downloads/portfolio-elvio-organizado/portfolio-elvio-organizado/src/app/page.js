import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProfileAnalysis from '@/components/ProfileAnalysis';
import About from '@/components/About';
import Trajectory from '@/components/Trajectory';
import Projects from '@/components/Projects';
import Stack from '@/components/Stack';
import Identity from '@/components/Identity';
import Contact from '@/components/Contact';
import Feedback from '@/components/Feedback';
import Footer from '@/components/Footer';
import RevealInit from '@/components/RevealInit';

// A página só compõe as seções: cada seção mora no seu próprio
// arquivo em src/components, e todos os textos vêm de src/data/content.js.
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <ProfileAnalysis />
        <About />
        <Trajectory />
        <Projects />
        <Stack />
        <Identity />
        <Contact />
        <Feedback />
      </main>
      <Footer />
      <RevealInit />
    </>
  );
}
