import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';
import CategoryList from './components/CategoryList';
import CategoryForm from './components/CategoryForm';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-stone-100 text-stone-800 font-serif">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<CategoryList />} />
          <Route path="/categorias/nova" element={<CategoryForm />} />
          <Route path="/categorias/editar/:id" element={<CategoryForm />} />
          <Route path="/sobre" element={<div className="container mx-auto p-8 flex-grow">Sobre Nós (Em breve nos arquivos)</div>} />
          <Route path="/contato" element={<div className="container mx-auto p-8 flex-grow">Contato (Envie um pombo correio)</div>} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
