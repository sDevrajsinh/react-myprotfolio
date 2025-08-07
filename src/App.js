// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './Pages/Home';
import PortfolioDetails from './Pages/PortfolioDetails';
import ServiceDetails from './Pages/ServiceDetails';
import StarterPage from './Pages/StarterPage';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './Pages/About';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/portfolio-details" element={<PortfolioDetails />} />
        <Route path="/service-details" element={<ServiceDetails />} />
        <Route path="/starter-page" element={<StarterPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
