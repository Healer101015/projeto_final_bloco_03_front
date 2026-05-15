import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { buscar, cadastrar, atualizar } from '../services/Service';
import { Scroll, Check, CaretLeft, Flask } from '@phosphor-icons/react';

const FormCategoria = () => {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      fetchCategory();
    }
  }, [id]);

  const fetchCategory = async () => {
    try {
      const setDadosTemp = (dados) => {
        setNome(dados.nome || '');
        setDescricao(dados.descricao || '');
      };
      await buscar(`/categorias/${id}`, setDadosTemp);
    } catch (err) {
      console.error('Erro ao buscar categoria:', err);
      alert('Falha ao ler os registros da ordem.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = { nome, descricao };

    try {
      if (isEdit) {
        await atualizar('/categorias', { id: parseInt(id), ...payload }, () => {});
      } else {
        await cadastrar('/categorias', payload, () => {});
      }
      setLoading(false);
      navigate('/categorias');
    } catch (err) {
      console.error('Erro ao salvar categoria:', err);
      alert('Falha ao registrar a ordem nos arquivos. Verifique se preencheu todos os campos.');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-stone-100 font-serif text-stone-800 min-h-screen flex justify-center items-center">
      <div className="bg-amber-50 border-2 border-stone-300 rounded-lg shadow-xl max-w-lg w-full p-8 relative">
        
        <Link to="/categorias" className="text-stone-600 hover:text-amber-700 flex items-center gap-1 mb-6 transition-colors">
          <CaretLeft size={16} weight="bold" /> Voltar aos Arquivos
        </Link>

        <h1 className="text-2xl font-bold flex items-center gap-2 mb-6 text-stone-900 border-b-2 border-stone-300 pb-2">
          <Scroll size={28} className="text-amber-700" /> 
          {isEdit ? 'Retificar Ordem' : 'Nova Ordem de Alquimia'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nome" className="block text-sm font-bold text-stone-700 mb-1">
              Nome da Ordem
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-400">
                <Flask size={18} />
              </span>
              <input
                type="text"
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: Poções de Cura"
                required
                className="w-full pl-10 pr-4 py-2 bg-white border-2 border-stone-300 rounded-lg focus:border-amber-600 outline-none transition-colors text-stone-800"
              />
            </div>
          </div>

          <div>
            <label htmlFor="descricao" className="block text-sm font-bold text-stone-700 mb-1">
              Descrição do Pergaminho
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-400">
                <Scroll size={18} />
              </span>
              <input
                type="text"
                id="descricao"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Ex: Elixires vitais e restauradores de vida"
                required
                className="w-full pl-10 pr-4 py-2 bg-white border-2 border-stone-300 rounded-lg focus:border-amber-600 outline-none transition-colors text-stone-800"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-700 text-amber-50 px-6 py-3 rounded-lg font-bold hover:bg-amber-600 transition-colors flex items-center justify-center gap-2 shadow-md border-2 border-amber-900 disabled:bg-stone-400 disabled:border-stone-500 disabled:cursor-not-allowed"
            >
              {loading ? (
                'Registrando...'
              ) : (
                <>
                  <Check size={20} weight="bold" /> {isEdit ? 'Atualizar Pergaminho' : 'Selar Ordem'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormCategoria;
