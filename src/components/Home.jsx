import React from 'react';
import { Link } from 'react-router-dom';
import { CaretRight, Truck, ShieldCheck, Clock, Flask, Scroll, Heartbeat, Sword } from '@phosphor-icons/react';
import heroVideo from '../assets/hero-video.mp4';
import bigGif from '../assets/day-2-the-retro-pixel-art-design-full-ai-v0-9mkujkyjeekf1.gif';
import smallGif from '../assets/e619260a9a2aa8dfa91654e9906ba0b1.gif';
import gif1 from '../assets/293263670b8780146ab0c4e40a2ea890.gif';
import gif2 from '../assets/5ce9f58a58975cb615bbbbefa1cd3def.gif';
import gif3 from '../assets/e6ca9e36738259.5727c4e790a74.gif';
import pocaoGif from '../assets/pocao.gif';
import ervasNaturaisGif from '../assets/ervasNaturais.gif';

const Home = () => {
  return (
    <main className="flex-grow bg-stone-900 font-serif text-stone-100 relative min-h-screen">
      {/* Falling Embers Effect */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden h-full">
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
      </div>

      {/* Hero Section */}
      <section className="relative text-stone-100 py-24 border-b-4 border-amber-800 overflow-hidden bg-stone-900">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
        >
          <source src={heroVideo} type="video/mp4" />
          Seu navegador não suporta vídeos.
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-transparent z-10"></div>
        
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-20">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <span className="text-amber-500 font-bold uppercase tracking-widest text-sm">O Alquimista da Vila</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight mt-2 text-amber-100 drop-shadow-lg">
              Elixires e Poções para Todas as Suas Jornadas
            </h1>
            <p className="text-stone-300 text-lg mb-8 leading-relaxed drop-shadow">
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
            <div className="relative w-80 h-80 bg-stone-800 rounded-lg flex items-center justify-center border-4 border-amber-800 shadow-2xl overflow-hidden">
              <img src={bigGif} alt="Hero Animation" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-stone-900/80 p-4 text-center">
                <span className="text-xl font-bold text-amber-100 block">Laboratório Arcano</span>
                <span className="text-sm text-stone-400">Onde a magia acontece</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prophecy Section */}
      <section className="py-16 bg-stone-900 text-amber-100 border-b-2 border-amber-800 relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/brick-wall.png')]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <span className="text-amber-600 font-bold uppercase tracking-widest text-xs">Escrito nas Estrelas</span>
          <h2 className="text-3xl font-bold mb-4 mt-2 font-serif flex items-center justify-center gap-2">
             A Profecia do Alquimista
          </h2>
          <p className="text-xl md:text-2xl font-light italic text-stone-300 max-w-3xl mx-auto leading-relaxed">
            "Quando a última sombra cobrir o vale, o elixir dourado surgirá da forja do mestre. Aquele que portar a cura restaurará a paz eterna."
          </p>
          <div className="w-24 h-1 bg-amber-700 mx-auto mt-6"></div>
        </div>
      </section>

      {/* Services/Features Section */}
      <section className="py-16 bg-stone-800 border-b-2 border-amber-800/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-amber-100 flex items-center justify-center gap-2">
              <Scroll size={32} className="text-amber-700" /> Vantagens da Nossa Guilda
            </h2>
            <p className="text-stone-400 mt-2">Por que confiar em nossos alquimistas?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-stone-700 border-2 border-amber-900/40 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all group flex flex-col items-center p-6 text-center">
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-amber-700 bg-stone-800 flex items-center justify-center">
                <img src={gif1} alt="Mensageiro" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-xl text-amber-100 group-hover:text-amber-500 transition-colors">Voo do Grifo</h3>
              <p className="text-sm text-stone-300 mt-2 leading-relaxed">
                Nossos mensageiros alados entregam seus elixires em qualquer taverna em até 2 horas.
              </p>
            </div>

            <div className="bg-stone-700 border-2 border-amber-900/40 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all group flex flex-col items-center p-6 text-center">
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-amber-700 bg-stone-800 flex items-center justify-center">
                <img src={gif2} alt="Qualidade" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-xl text-amber-100 group-hover:text-amber-500 transition-colors">Selo do Conselho</h3>
              <p className="text-sm text-stone-300 mt-2 leading-relaxed">
                Cada erva e poção é testada e aprovada pelo Alto Conselho de Magos do reino.
              </p>
            </div>

            <div className="bg-stone-700 border-2 border-amber-900/40 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all group flex flex-col items-center p-6 text-center">
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-amber-700 bg-stone-800 flex items-center justify-center">
                <img src={smallGif} alt="Sempre Aberto" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-xl text-amber-100 group-hover:text-amber-500 transition-colors">Chama Eterna</h3>
              <p className="text-sm text-stone-300 mt-2 leading-relaxed">
                Nossos balcões nunca fecham. Atendimento dia e noite para aventureiros feridos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section - Tarot Card Style */}
      <section className="py-16 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/brick-wall.png')]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-between items-center mb-12 border-b-2 border-amber-800/20 pb-4">
            <h2 className="text-3xl font-bold text-amber-100 flex items-center gap-2">
              <Scroll size={32} className="text-amber-700" /> Ordens e Categorias
            </h2>
            <Link to="/categorias" className="text-amber-500 font-bold hover:text-amber-400 transition-colors flex items-center gap-1">
              Ver Todas <CaretRight size={16} weight="bold" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1: Poções de Cura */}
            <div className="bg-stone-800 rounded-lg overflow-hidden border-2 border-amber-900/40 hover:border-amber-500 transition-all group cursor-pointer flex flex-col h-[400px] shadow-2xl">
              <div className="h-2/3 bg-stone-700 relative overflow-hidden border-b-2 border-amber-900/40">
                <img src={pocaoGif} alt="Poções" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-800 to-transparent"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between bg-stone-800">
                <div>
                  <h3 className="font-bold text-xl text-amber-100 group-hover:text-amber-500 transition-colors">Poções de Cura</h3>
                  <p className="text-xs text-stone-400 mt-1">Elixires vitais e restauradores</p>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs text-stone-500 font-mono">ORDEM #01</span>
                  <Flask size={24} className="text-amber-700 group-hover:text-amber-500 transition-colors" weight="fill" />
                </div>
              </div>
            </div>

            {/* Card 2: Ervas Naturais */}
            <div className="bg-stone-800 rounded-lg overflow-hidden border-2 border-amber-900/40 hover:border-amber-500 transition-all group cursor-pointer flex flex-col h-[400px] shadow-2xl">
              <div className="h-2/3 bg-stone-700 relative overflow-hidden border-b-2 border-amber-900/40">
                <img src={ervasNaturaisGif} alt="Ervas" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-800 to-transparent"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between bg-stone-800">
                <div>
                  <h3 className="font-bold text-xl text-amber-100 group-hover:text-amber-500 transition-colors">Ervas Naturais</h3>
                  <p className="text-xs text-stone-400 mt-1">Raízes e folhas colhidas na lua</p>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs text-stone-500 font-mono">ORDEM #02</span>
                  <Heartbeat size={24} className="text-amber-700 group-hover:text-amber-500 transition-colors" weight="fill" />
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-stone-800 rounded-lg overflow-hidden border-2 border-amber-900/40 hover:border-amber-500 transition-all group cursor-pointer flex flex-col h-[400px] shadow-2xl">
              <div className="h-2/3 bg-stone-700 relative overflow-hidden border-b-2 border-amber-900/40">
                <img src={gif3} alt="Pergaminhos" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-800 to-transparent"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between bg-stone-800">
                <div>
                  <h3 className="font-bold text-xl text-amber-100 group-hover:text-amber-500 transition-colors">Pergaminhos</h3>
                  <p className="text-xs text-stone-400 mt-1">Fórmulas antigas e feitiços</p>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs text-stone-500 font-mono">ORDEM #03</span>
                  <Scroll size={24} className="text-amber-700 group-hover:text-amber-500 transition-colors" weight="fill" />
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-stone-800 rounded-lg overflow-hidden border-2 border-amber-900/40 hover:border-amber-500 transition-all group cursor-pointer flex flex-col h-[400px] shadow-2xl">
              <div className="h-2/3 bg-stone-700 relative overflow-hidden border-b-2 border-amber-900/40">
                <img src={smallGif} alt="Antídotos" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-800 to-transparent"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between bg-stone-800">
                <div>
                  <h3 className="font-bold text-xl text-amber-100 group-hover:text-amber-500 transition-colors">Antídotos</h3>
                  <p className="text-xs text-stone-400 mt-1">Contra venenos e maldições</p>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs text-stone-500 font-mono">ORDEM #04</span>
                  <Sword size={24} className="text-amber-700 group-hover:text-amber-500 transition-colors" weight="fill" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
