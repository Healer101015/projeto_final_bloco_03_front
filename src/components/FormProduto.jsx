import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { buscar, cadastrar, atualizar } from '../services/Service';
import { Scroll, Check, CaretLeft, Flask, Coin, Image } from '@phosphor-icons/react';

const FormProduto = () => {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [foto, setFoto] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchCategorias();
    if (id) {
      setIsEdit(true);
      fetchProduto();
    }
  }, [id]);

  const fetchCategorias = async () => {
    try {
      await buscar('/categorias', setCategorias);
    } catch (err) {
      console.error('Erro ao buscar categorias:', err);
    }
  };

  const fetchProduto = async () => {
    try {
      const setDadosTemp = (dados) => {
        setNome(dados.nome || '');
        setPreco(dados.preco || '');
        setFoto(dados.foto || '');
        setCategoriaId(dados.categoria?.id || '');
      };
      await buscar(`/produtos/${id}`, setDadosTemp);
    } catch (err) {
      console.error('Erro ao buscar produto:', err);
      alert('Falha ao ler os registros do item.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      nome,
      preco: parseFloat(preco),
      foto,
      categoria: { id: parseInt(categoriaId) }
    };

    try {
      if (isEdit) {
        await atualizar('/produtos', { id: parseInt(id), ...payload }, () => {});
      } else {
        await cadastrar('/produtos', payload, () => {});
      }
      setLoading(false);
      navigate('/produtos');
    } catch (err) {
      console.error('Erro ao salvar produto:', err);
      alert('Falha ao registrar o item nos arquivos.');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-stone-100 font-serif text-stone-800 min-h-screen flex justify-center items-center">
      <div className="bg-amber-50 border-2 border-stone-300 rounded-lg shadow-xl max-w-lg w-full p-8 relative">
        
        <Link to="/produtos" className="text-stone-600 hover:text-amber-700 flex items-center gap-1 mb-6 transition-colors">
          <CaretLeft size={16} weight="bold" /> Voltar ao Inventário
        </Link>

        <h1 className="text-2xl font-bold flex items-center gap-2 mb-6 text-stone-900 border-b-2 border-stone-300 pb-2">
          <Flask size={28} className="text-amber-700" weight="fill" /> 
          {isEdit ? 'Retificar Elixir' : 'Novo Elixir'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nome" className="block text-sm font-bold text-stone-700 mb-1">
              Nome do Elixir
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
                placeholder="Ex: Poção de Cura Maior"
                required
                className="w-full pl-10 pr-4 py-2 bg-white border-2 border-stone-300 rounded-lg focus:border-amber-600 outline-none transition-colors text-stone-800"
              />
            </div>
          </div>

          <div>
            <label htmlFor="preco" className="block text-sm font-bold text-stone-700 mb-1">
              Preço (Moedas de Ouro)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-400">
                <Coin size={18} weight="fill" />
              </span>
              <input
                type="number"
                step="0.01"
                id="preco"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                placeholder="Ex: 50.00"
                required
                className="w-full pl-10 pr-4 py-2 bg-white border-2 border-stone-300 rounded-lg focus:border-amber-600 outline-none transition-colors text-stone-800"
              />
            </div>
          </div>

          <div>
            <label htmlFor="foto" className="block text-sm font-bold text-stone-700 mb-1">
              URL do Selo Visual (Foto)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-400">
                <Image size={18} />
              </span>
              <input
                type="text"
                id="foto"
                value={foto}
                onChange={(e) => setFoto(e.target.value)}
                placeholder="URL da imagem"
                className="w-full pl-10 pr-4 py-2 bg-white border-2 border-stone-300 rounded-lg focus:border-amber-600 outline-none transition-colors text-stone-800"
              />
            </div>
          </div>

          <div>
            <label htmlFor="categoria" className="block text-sm font-bold text-stone-700 mb-1">
              Ordem (Categoria)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-400">
                <Scroll size={18} />
              </span>
              <select
                id="categoria"
                value={categoriaId}
                onChange={(e) => setCategoriaId(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2 bg-white border-2 border-stone-300 rounded-lg focus:border-amber-600 outline-none transition-colors text-stone-800"
              >
                <option value="">Selecione uma Ordem</option>
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.descricao || cat.nome}
                  </option>
                ))}
              </select>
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
                  <Check size={20} weight="bold" /> {isEdit ? 'Atualizar Pergaminho' : 'Selar Item'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormProduto;
