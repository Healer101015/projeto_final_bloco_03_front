import React from 'react';
import { Pencil, Trash, Flask } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

const CardCategorias = ({ categoria }) => {
  return (
    <div className="bg-amber-50 border-2 border-stone-300 rounded-lg p-6 hover:border-amber-600 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between h-full">
      <div>
        <div className="bg-stone-200 text-amber-700 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:text-amber-50 transition-colors border border-stone-300">
          <Flask size={24} weight="fill" />
        </div>
        <h3 className="font-bold text-lg text-stone-800 group-hover:text-amber-700 transition-colors">
          {categoria.descricao || categoria.nome}
        </h3>
        <p className="text-xs text-stone-500 mt-1 font-mono">ID: #{categoria.id}</p>
      </div>
      
      <div className="flex justify-end gap-3 mt-6 border-t border-stone-200 pt-4">
        <Link
          to={`/categorias/editar/${categoria.id}`}
          className="text-stone-600 hover:text-amber-600 transition-colors p-1 flex items-center gap-1 text-sm font-semibold"
          title="Editar Ordem"
        >
          <Pencil size={18} weight="bold" /> Editar
        </Link>
        <Link
          to={`/categorias/deletar/${categoria.id}`}
          className="text-stone-600 hover:text-red-600 transition-colors p-1 flex items-center gap-1 text-sm font-semibold"
          title="Destruir Ordem"
        >
          <Trash size={18} weight="bold" /> Deletar
        </Link>
      </div>
    </div>
  );
};

export default CardCategorias;
