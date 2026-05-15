import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';
import ListaCategorias from './components/ListaCategorias';
import FormCategoria from './components/FormCategoria';
import DeleteCategoria from './components/DeleteCategoria';
import ListaProdutos from './components/ListaProdutos';
import FormProduto from './components/FormProduto';
import DeleteProduto from './components/DeleteProduto';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-stone-100 text-stone-800 font-serif">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<ListaCategorias />} />
          <Route path="/categorias/nova" element={<FormCategoria />} />
          <Route path="/categorias/editar/:id" element={<FormCategoria />} />
          <Route path="/categorias/deletar/:id" element={<DeleteCategoria />} />
          
          <Route path="/produtos" element={<ListaProdutos />} />
          <Route path="/produtos/novo" element={<FormProduto />} />
          <Route path="/produtos/editar/:id" element={<FormProduto />} />
          <Route path="/produtos/deletar/:id" element={<DeleteProduto />} />
          
          <Route path="/sobre" element={<div className="container mx-auto p-8 flex-grow text-center text-xl text-stone-600 mt-20">Sobre Nós (Em breve nos arquivos)</div>} />
          <Route path="/contato" element={<div className="container mx-auto p-8 flex-grow text-center text-xl text-stone-600 mt-20">Contato (Envie um pombo correio)</div>} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
