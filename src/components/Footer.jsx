import React from 'react';
import { FacebookLogo, InstagramLogo, TwitterLogo, Flask, CreditCard, Bank, PixLogo, Scroll } from '@phosphor-icons/react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-400 font-serif border-t-4 border-amber-800">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand & About */}
        <div>
          <div className="flex items-center gap-2 text-amber-500 font-bold text-2xl mb-4">
            <Flask size={32} weight="fill" className="text-amber-600" />
            <span>A Taverna Das Poções</span>
          </div>
          <p className="text-sm leading-relaxed mb-6 text-stone-400">
            Sua taverna de confiança no reino. Elixires, poções e ervas medicinais entregues diretamente na sua mesa ou castelo.
          </p>
          <div className="flex gap-4 text-stone-300">
            <a href="#" className="hover:text-amber-500 transition-colors">
              <FacebookLogo size={24} weight="fill" />
            </a>
            <a href="#" className="hover:text-amber-500 transition-colors">
              <InstagramLogo size={24} weight="fill" />
            </a>
            <a href="#" className="hover:text-amber-500 transition-colors">
              <TwitterLogo size={24} weight="fill" />
            </a>
          </div>
        </div>

        {/* Links: Guildas (Categorias) */}
        <div>
          <h3 className="text-amber-100 font-bold mb-4 text-lg">Guildas & Ordens</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-amber-500 transition-colors">Poções de Cura</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Ervas Naturais</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Pergaminhos Antigos</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Antídotos</a></li>
          </ul>
        </div>

        {/* Links: Ajuda */}
        <div>
          <h3 className="text-amber-100 font-bold mb-4 text-lg">Pergaminhos de Ajuda</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-amber-500 transition-colors">Fale com o Taberneiro</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Perguntas Frequentes</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Leis do Reino (Privacidade)</a></li>
          </ul>
        </div>

        {/* Payment & Contact */}
        <div>
          <h3 className="text-amber-100 font-bold mb-4 text-lg">Trocas (Pagamento)</h3>
          <div className="flex gap-3 text-stone-400 mb-6">
            <CreditCard size={32} weight="fill" className="text-amber-700" />
            <Bank size={32} weight="fill" className="text-amber-700" />
            <span className="text-xs bg-stone-800 px-2 py-1 rounded text-amber-500 self-center border border-amber-700">Moedas de Ouro</span>
          </div>
          <h3 className="text-amber-100 font-bold mb-2 text-sm">Pombo Correio</h3>
          <p className="text-sm">0800 123 4567 (Voz)</p>
          <p className="text-sm">contato@atavernadaspocoes.com.br</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-stone-800 py-6 text-sm text-center bg-stone-950">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {currentYear} A Taverna Das Poções. Todos os direitos reservados aos ferreiros e alquimistas.</p>
          <p className="text-xs text-stone-600">
            Reino de Fantasia | CNPJ: 00.000.000/0001-00 | Rua do Castelo, 123
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
