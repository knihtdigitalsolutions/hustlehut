import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage'
import { VantaCloudsHero } from './components/VantaBackground';
import Shop from './pages/Shop';
import LearningPortal from './pages/LearningPortal';
import Contact from './pages/ContactUs';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {

  return (
    <Router>
        {/* <Navbar /> */}
        <Navbar />
        <Routes> 
          {/* Main One-Page Site */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<LandingPage />} />
          
          {/* Phase 2: Shop Splash */}
          <Route path="/shop" element={<Shop />} />
          
          {/* Phase 2: Learning Portal */}
          <Route path="/learning" element={<LearningPortal />} />

          {/* Phase 3: Student Dashboard */}
          <Route path="/contact-us" element={<Contact />} />
        </Routes>
        <VantaCloudsHero>
          <Footer />
        </VantaCloudsHero>
    </Router>
  )
}

export default App
