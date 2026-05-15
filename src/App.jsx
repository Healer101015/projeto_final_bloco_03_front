import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white text-gray-800 font-sans">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<div className="container mx-auto p-8 flex-grow">Página de Categorias (Em breve)</div>} />
          <Route path="/sobre" element={<div className="container mx-auto p-8 flex-grow">Sobre Nós (Em breve)</div>} />
          <Route path="/contato" element={<div className="container mx-auto p-8 flex-grow">Contato (Em breve)</div>} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
