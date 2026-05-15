import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-stone-100 text-stone-800 font-serif">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<div className="container mx-auto p-8 flex-grow text-center text-2xl font-bold text-stone-600 mt-20">📜 Lista de Categorias (Disponível na Parte 3)</div>} />
          <Route path="/categorias/nova" element={<div className="container mx-auto p-8 flex-grow text-center text-2xl font-bold text-stone-600 mt-20">📜 Cadastrar Categoria (Disponível na Parte 3)</div>} />
          <Route path="/categorias/editar/:id" element={<div className="container mx-auto p-8 flex-grow text-center text-2xl font-bold text-stone-600 mt-20">📜 Editar Categoria (Disponível na Parte 3)</div>} />
          <Route path="/sobre" element={<div className="container mx-auto p-8 flex-grow text-center text-xl text-stone-600 mt-20">Sobre Nós (Em breve nos arquivos)</div>} />
          <Route path="/contato" element={<div className="container mx-auto p-8 flex-grow text-center text-xl text-stone-600 mt-20">Contato (Envie um pombo correio)</div>} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
