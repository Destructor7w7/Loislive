import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Clients from './components/Clients'
import ContactUs from './components/ContactUs'
import FooterSection from './components/FooterSection'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import DigitalDesign from './pages/DigitalDesign'
import Development from './pages/Development'
import Marketing from './pages/Marketing'
import AboutUs from './pages/AboutUs'

import Home from './pages/Home'

import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <FloatingWhatsApp />
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Pages */}
        <Route path="/diseno-digital" element={<DigitalDesign />} />
        <Route path="/desarrollos" element={<Development />} />
        <Route path="/marketing" element={<Marketing />} />
        <Route path="/nosotros" element={<AboutUs />} />
      </Routes>
      <FooterSection />
    </BrowserRouter>
  )
}

export default App
