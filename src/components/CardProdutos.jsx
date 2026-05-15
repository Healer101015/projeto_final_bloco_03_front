import React from 'react';
import { Pencil, Trash, Flask, Coin } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

const CardProdutos = ({ produto }) => {
  return (
    <div className="bg-amber-50 border-2 border-stone-300 rounded-lg overflow-hidden hover:border-amber-600 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between h-full">
      <div>
        <div className="relative h-48 bg-stone-200 flex items-center justify-center overflow-hidden">
          {produto.foto ? (
            <img src={produto.foto} alt={produto.nome} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          ) : (
            <Flask size={64} className="text-stone-400 group-hover:text-amber-600 transition-colors" weight="fill" />
          )}
          <div className="absolute top-2 right-2 bg-stone-900/80 text-amber-100 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
            <Coin size={14} weight="fill" className="text-amber-500" /> {produto.preco}
          </div>
        </div>
        
        <div className="p-6">
          <span className="text-xs text-amber-700 font-bold uppercase tracking-wider">
            {produto.categoria?.descricao || 'Sem Ordem'}
          </span>
          <h3 className="font-bold text-lg text-stone-800 group-hover:text-amber-700 transition-colors mt-1">
            {produto.nome}
          </h3>
          <p className="text-xs text-stone-500 mt-1 font-mono">ID: #{produto.id}</p>
        </div>
      </div>
      
      <div className="flex justify-end gap-3 p-4 border-t border-stone-200 bg-stone-50">
        <Link
          to={`/produtos/editar/${produto.id}`}
          className="text-stone-600 hover:text-amber-600 transition-colors p-1 flex items-center gap-1 text-sm font-semibold"
          title="Retificar Item"
        >
          <Pencil size={18} weight="bold" /> Editar
        </Link>
        <Link
          to={`/produtos/deletar/${produto.id}`}
          className="text-stone-600 hover:text-red-600 transition-colors p-1 flex items-center gap-1 text-sm font-semibold"
          title="Destruir Item"
        >
          <Trash size={18} weight="bold" /> Deletar
        </Link>
      </div>
    </div>
  );
};

export default CardProdutos;
