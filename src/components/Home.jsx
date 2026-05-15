import React from 'react';
import { CaretRight, Truck, ShieldCheck, Clock, Flask, Scroll, Heartbeat, Sword } from '@phosphor-icons/react';

const Home = () => {
  return (
    <main className="flex-grow bg-stone-100 font-serif text-stone-800">
      {/* Hero Section - The Alchemist Lab */}
      <section className="bg-stone-800 text-stone-100 py-24 border-b-4 border-amber-800 relative overflow-hidden">
        {/* Subtle pattern or overlay could go here */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
        
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <span className="text-amber-500 font-bold uppercase tracking-widest text-sm">O Alquimista da Vila</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight mt-2 text-amber-100">
              Elixires e Poções para Todas as Suas Jornadas
            </h1>
            <p className="text-stone-300 text-lg mb-8 leading-relaxed">
              Encontre tônicos de vida, antídotos e ervas raras preparadas pelos melhores alquimistas do reino. Preços justos em moedas de ouro.
            </p>
            <div className="flex gap-4">
              <button className="bg-amber-700 text-amber-50 px-6 py-3 rounded-lg font-semibold hover:bg-amber-600 transition-colors flex items-center gap-2 shadow-lg border-2 border-amber-900">
                Explorar Inventário <CaretRight size={18} weight="bold" />
              </button>
              <button className="border-2 border-stone-500 text-stone-300 px-6 py-3 rounded-lg font-semibold hover:bg-stone-700 hover:text-white transition-colors">
                Falar com Balconista
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-72 h-72 bg-stone-900 rounded-lg flex items-center justify-center border-4 border-amber-800 shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center text-amber-700 opacity-20">
                <Flask size={200} weight="fill" />
              </div>
              <div className="text-center z-10">
                <Flask size={80} weight="fill" className="text-amber-500 mx-auto mb-4 drop-shadow-lg" />
                <span className="text-xl font-bold text-amber-100 block">Poção de Cura</span>
                <span className="text-sm text-stone-400">+50 PV</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services/Features Section - Medieval Style */}
      <section className="py-12 bg-amber-50 border-b-2 border-stone-300">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 p-6 bg-stone-100 border-2 border-stone-300 rounded-lg shadow-sm">
            <div className="bg-amber-100 p-3 rounded-full text-amber-700 border border-amber-300">
              <Truck size={32} weight="fill" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-stone-800">Mensageiro Rápido</h3>
              <p className="text-sm text-stone-600">Entrega via cavalo alado em até 2 horas.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-stone-100 border-2 border-stone-300 rounded-lg shadow-sm">
            <div className="bg-amber-100 p-3 rounded-full text-amber-700 border border-amber-300">
              <ShieldCheck size={32} weight="fill" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-stone-800">Qualidade Real</h3>
              <p className="text-sm text-stone-600">Ervas testadas pelo conselho de magos.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-stone-100 border-2 border-stone-300 rounded-lg shadow-sm">
            <div className="bg-amber-100 p-3 rounded-full text-amber-700 border border-amber-300">
              <Clock size={32} weight="fill" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-stone-800">Sempre Aberto</h3>
              <p className="text-sm text-stone-600">Atendimento dia e noite para aventureiros.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section - Parchment Cards */}
      <section className="py-16 bg-stone-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10 border-b-2 border-stone-300 pb-4">
            <h2 className="text-3xl font-bold text-stone-800 flex items-center gap-2">
              <Scroll size={32} className="text-amber-700" /> Ordens e Categorias
            </h2>
            <button className="text-amber-700 font-bold hover:text-amber-800 transition-colors flex items-center gap-1">
              Ver Todas <CaretRight size={16} weight="bold" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Poções de Cura', icon: <Flask size={36} weight="fill" /> },
              { name: 'Ervas Naturais', icon: <Heartbeat size={36} weight="fill" /> },
              { name: 'Pergaminhos', icon: <Scroll size={36} weight="fill" /> },
              { name: 'Antídotos', icon: <Sword size={36} weight="fill" /> } // Sword as protection/antidote metaphor
            ].map((cat, index) => (
              <div key={index} className="bg-amber-50 p-6 rounded-lg text-center border-2 border-stone-300 hover:border-amber-600 hover:shadow-lg transition-all cursor-pointer group">
                <div className="bg-stone-200 text-amber-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-700 group-hover:text-amber-50 transition-colors border border-stone-300">
                  {cat.icon}
                </div>
                <h3 className="font-bold text-lg text-stone-800 group-hover:text-amber-700 transition-colors">{cat.name}</h3>
                <p className="text-xs text-stone-500 mt-1">Grumetes e Aprendizes</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
