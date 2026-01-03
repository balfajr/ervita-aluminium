// src/App.jsx
import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Navbar from "./components/layouts/Navbar" // Sesuaikan path folder layout
import Footer from "./components/layouts/footer" // Sesuaikan path folder layout

import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services" // <--- Import Page Services
import Contact from "./pages/Contact"

const App = () => {
  return (
    <Router>
      {/* Navbar di luar Routes agar muncul terus */}
      <Navbar /> 

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        <Route path="/services" element={<Services />} />
        
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </Router>
  )
}

export default App