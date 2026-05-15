import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Heart, MagnifyingGlass, Flask, Scroll } from '@phosphor-icons/react';
import MusicPlayer from './MusicPlayer';

const Navbar = () => {
  return (
    <header className="bg-stone-900 text-stone-100 font-serif border-b-4 border-amber-800 sticky top-0 z-50 shadow-2xl">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 text-amber-500 font-bold text-2xl hover:text-amber-400 transition-colors">
          <Flask size={36} weight="fill" className="text-amber-600" />
          <span className="tracking-wider">A Taverna Das Poções</span>
        </Link>

        {/* Search Bar (Medieval Style) */}
        <div className="hidden md:flex items-center bg-stone-800 rounded-lg px-4 py-2 w-1/3 border-2 border-stone-700 focus-within:border-amber-600 transition-colors">
          <MagnifyingGlass size={20} className="text-stone-500" />
          <input
            type="text"
            placeholder="Buscar elixires e ervas..."
            className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder-stone-600 text-stone-200"
          />
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex gap-12 text-stone-300 font-medium text-xl">
          <Link to="/" className="hover:text-amber-400 transition-colors flex items-center gap-1">
            Home
          </Link>
          <Link to="/categorias" className="hover:text-amber-400 transition-colors flex items-center gap-1">
            <Scroll size={20} className="inline" /> Categorias
          </Link>
          <Link to="/produtos" className="hover:text-amber-400 transition-colors flex items-center gap-1">
            <Flask size={20} className="inline" /> Produtos
          </Link>
          <Link to="/sobre" className="hover:text-amber-400 transition-colors">Sobre</Link>
          <Link to="/contato" className="hover:text-amber-400 transition-colors">Contato</Link>
        </nav>

        {/* Actions */}
        <div className="flex gap-6 items-center text-stone-300">
          <MusicPlayer />
          <button className="hover:text-amber-400 transition-colors relative">
            <Heart size={24} weight="fill" className="text-red-700" />
            <span className="absolute -top-2 -right-2 bg-amber-600 text-stone-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border border-stone-900">0</span>
          </button>
          <button className="hover:text-amber-400 transition-colors relative">
            <ShoppingCart size={24} weight="fill" className="text-stone-400" />
            <span className="absolute -top-2 -right-2 bg-amber-600 text-stone-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border border-stone-900">0</span>
          </button>
          <button className="hover:text-amber-400 transition-colors">
            <User size={24} weight="fill" className="text-stone-400" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
