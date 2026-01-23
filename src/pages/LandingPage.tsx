import Hero from '../components/Hero';
import Features from '../components/Features';
import Updates from './Updates';
import Contact from './ContactUs';
import { VantaDotsBackground } from '../components/VantaBackground';
// import Scene from './components/canvas/Scene'; // Three.js Logic

const LandingPage = () => {
  return (
    <main className="relative z-10 bg-transparent">
      <VantaDotsBackground>
        <Hero />
        <Features /> 
        <Updates />
        <Contact />
      </VantaDotsBackground>
    </main>
  );
};

export default LandingPage;