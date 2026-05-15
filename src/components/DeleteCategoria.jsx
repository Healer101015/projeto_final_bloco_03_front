import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { deletar, buscar } from '../services/Service';
import { Trash, CaretLeft, ShieldWarning } from '@phosphor-icons/react';

const DeleteCategoria = () => {
  const [categoria, setCategoria] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      fetchCategory();
    }
  }, [id]);

  const fetchCategory = async () => {
    try {
      await buscar(`/categorias/${id}`, setCategoria);
    } catch (err) {
      console.error('Erro ao buscar categoria:', err);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deletar(`/categorias/${id}`);
      setLoading(false);
      navigate('/categorias');
    } catch (err) {
      console.error('Erro ao deletar categoria:', err);
      alert('Falha ao destruir a ordem.');
      setLoading(false);
    }
  };

  if (!categoria) {
    return (
      <div className="flex justify-center items-center h-64 bg-stone-100 font-serif">
        <div className="text-xl text-stone-600 animate-pulse">Buscando registros...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 bg-stone-100 font-serif text-stone-800 min-h-screen flex justify-center items-center">
      <div className="bg-amber-50 border-2 border-red-300 rounded-lg shadow-xl max-w-lg w-full p-8 relative">
        
        <Link to="/categorias" className="text-stone-600 hover:text-amber-700 flex items-center gap-1 mb-6 transition-colors">
          <CaretLeft size={16} weight="bold" /> Voltar aos Arquivos
        </Link>

        <div className="text-center mb-6">
          <div className="bg-red-100 text-red-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-red-300">
            <ShieldWarning size={36} weight="fill" />
          </div>
          <h1 className="text-2xl font-bold text-stone-900 mb-2">Destruir Ordem?</h1>
          <p className="text-stone-600">
            Tem certeza que deseja apagar a ordem <span className="font-bold text-red-700">"{categoria.descricao || categoria.nome}"</span> dos arquivos do reino?
          </p>
          <p className="text-xs text-red-600 mt-2">Esta ação é irreversível e os alquimistas perderão esta receita!</p>
        </div>

        <div className="flex gap-4">
          <Link
            to="/categorias"
            className="flex-1 bg-stone-200 text-stone-700 px-6 py-3 rounded-lg font-bold hover:bg-stone-300 transition-colors text-center border-2 border-stone-300"
          >
            Cancelar
          </Link>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 bg-red-700 text-red-50 px-6 py-3 rounded-lg font-bold hover:bg-red-600 transition-colors flex items-center justify-center gap-2 shadow-md border-2 border-red-900 disabled:bg-stone-400 disabled:border-stone-500 disabled:cursor-not-allowed"
          >
            {loading ? (
              'Destruindo...'
            ) : (
              <>
                <Trash size={20} weight="bold" /> Destruir
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteCategoria;
