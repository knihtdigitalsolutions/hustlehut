import Hero from '../components/ui/Hero';
import Features from '../components/ui/Features';
import Updates from './Updates';
import Contact from './ContactUs';
// import Scene from './components/canvas/Scene'; // Three.js Logic

const LandingPage = () => {
  return (
    <>
      <Hero />
      <Features /> 
      <Updates />
      <Contact />
    </>
  );
};

export default LandingPage;