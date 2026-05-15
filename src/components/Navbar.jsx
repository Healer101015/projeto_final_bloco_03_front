import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Heart, MagnifyingGlass, Prescription } from '@phosphor-icons/react';

const Navbar = () => {
  return (
    <header className="bg-white shadow-sm border-b border-emerald-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-emerald-600 font-bold text-2xl">
          <Prescription size={32} weight="fill" />
          <span>FarmaViva</span>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3 border border-transparent focus-within:border-emerald-300 focus-within:bg-white transition-all">
          <MagnifyingGlass size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Buscar medicamentos e produtos..."
            className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder-gray-500"
          />
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex gap-8 text-gray-600 font-medium text-sm">
          <Link to="/" className="hover:text-emerald-600 transition-colors">Home</Link>
          <Link to="/categorias" className="hover:text-emerald-600 transition-colors">Categorias</Link>
          <Link to="/sobre" className="hover:text-emerald-600 transition-colors">Sobre</Link>
          <Link to="/contato" className="hover:text-emerald-600 transition-colors">Contato</Link>
        </nav>

        {/* Actions */}
        <div className="flex gap-5 items-center text-gray-600">
          <button className="hover:text-emerald-600 transition-colors relative">
            <Heart size={24} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
          </button>
          <button className="hover:text-emerald-600 transition-colors relative">
            <ShoppingCart size={24} />
            <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
          </button>
          <button className="hover:text-emerald-600 transition-colors">
            <User size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
