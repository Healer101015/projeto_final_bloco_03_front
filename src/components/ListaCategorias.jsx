import React, { useState, useEffect } from 'react';
import { buscar } from '../services/Service';
import CardCategorias from './CardCategorias';
import { Plus, Scroll } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

const ListaCategorias = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      await buscar('/categorias', setCategories);
      setLoading(false);
    } catch (err) {
      console.error('Erro ao buscar categorias:', err);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 bg-stone-100 font-serif">
        <div className="text-xl text-stone-600 animate-pulse">Consultando os arquivos do reino...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 bg-stone-100 font-serif text-stone-800 min-h-screen">
      <div className="flex justify-between items-center mb-8 border-b-2 border-stone-300 pb-4">
        <h1 className="text-3xl font-bold flex items-center gap-2 text-stone-900">
          <Scroll size={36} className="text-amber-700" /> Ordens de Alquimia (Categorias)
        </h1>
        <Link
          to="/categorias/nova"
          className="bg-amber-700 text-amber-50 px-4 py-2 rounded-lg font-semibold hover:bg-amber-600 transition-colors flex items-center gap-2 shadow-md border-2 border-amber-900"
        >
          <Plus size={18} weight="bold" /> Nova Ordem
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="text-center text-stone-500 py-12 bg-amber-50 border-2 border-dashed border-stone-300 rounded-lg">
          Nenhuma ordem registrada nos arquivos.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CardCategorias key={category.id} categoria={category} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ListaCategorias;
