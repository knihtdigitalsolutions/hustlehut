import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage'
import { VantaCloudsHero, VantaDotsBackground } from './components/ui/VantaBackground';
import Shop from './pages/Shop';
import LearningPortal from './pages/LearningPortal';
import Contact from './pages/ContactUs';
import Navbar from './components/ui/Navbar';
import Footer from './components/ui/Footer';

function App() {

  return (
    <Router>
      <div className="bg-slate-950 text-white selection:bg-cyan-500/30">
        {/* <Navbar /> */}
        <Navbar />
        <main className="relative z-10">
          <VantaDotsBackground>
            <Routes>
              {/* Main One-Page Site */}
              <Route path="/" element={<LandingPage />} />
              
              {/* Phase 2: Shop Splash */}
              <Route path="/shop" element={<Shop />} />
              
              {/* Phase 2: Learning Portal */}
              <Route path="/learning" element={<LearningPortal />} />

              {/* Phase 3: Student Dashboard */}
              <Route path="/contact-us" element={<Contact />} />
            </Routes>
            
          </VantaDotsBackground>
          <VantaCloudsHero>
            <Footer />
          </VantaCloudsHero>
        </main>
      </div>
    </Router>
  )
}

export default App
