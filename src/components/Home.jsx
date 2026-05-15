import React from 'react';
import { CaretRight, Truck, ShieldCheck, Clock, Prescription, Pill, Heartbeat } from '@phosphor-icons/react';

const Home = () => {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Cuidado e Saúde para Você e Sua Família
            </h1>
            <p className="text-emerald-50 text-lg mb-8">
              Encontre os melhores medicamentos, produtos de beleza e cuidados pessoais com preços baixos e entrega rápida.
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-emerald-600 px-6 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-colors flex items-center gap-2 shadow-lg">
                Comprar Agora <CaretRight size={18} weight="bold" />
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-emerald-600 transition-colors shadow-lg">
                Ver Ofertas
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            {/* Abstract geometric shape or illustration placeholder */}
            <div className="relative w-72 h-72 bg-white bg-opacity-10 rounded-full flex items-center justify-center backdrop-blur-sm border border-emerald-400 border-opacity-30">
              <div className="absolute inset-0 flex items-center justify-center text-emerald-100 opacity-20">
                <Prescription size={200} weight="fill" />
              </div>
              <div className="text-center z-10">
                <Pill size={80} weight="fill" className="text-emerald-100 mx-auto mb-4 drop-shadow-lg" />
                <span className="text-xl font-semibold">Tudo o que você precisa</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 p-6 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
              <Truck size={32} weight="fill" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Entrega Rápida</h3>
              <p className="text-sm text-gray-500">Receba em até 2 horas na sua casa.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
              <ShieldCheck size={32} weight="fill" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Compra Segura</h3>
              <p className="text-sm text-gray-500">Garantia de procedência em todos os produtos.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
              <Clock size={32} weight="fill" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Atendimento 24h</h3>
              <p className="text-sm text-gray-500">Suporte farmacêutico a qualquer hora.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Teaser */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800">Categorias em Destaque</h2>
            <button className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors flex items-center gap-1">
              Ver Todas <CaretRight size={16} weight="bold" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Medicamentos', 'Beleza', 'Infantil', 'Suplementos'].map((cat, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl text-center border border-gray-100 hover:border-emerald-300 hover:shadow-lg transition-all cursor-pointer group">
                <div className="bg-emerald-50 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  {index === 0 && <Prescription size={32} />}
                  {index === 1 && <Heartbeat size={32} />}
                  {index === 2 && <Pill size={32} />}
                  {index === 3 && <Heartbeat size={32} />}
                </div>
                <h3 className="font-semibold text-gray-800 group-hover:text-emerald-600 transition-colors">{cat}</h3>
                <p className="text-xs text-gray-400 mt-1">Confira os produtos</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
