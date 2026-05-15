import React from 'react';
import { FacebookLogo, InstagramLogo, TwitterLogo, Prescription, CreditCard, Bank, PixLogo } from '@phosphor-icons/react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand & About */}
        <div>
          <div className="flex items-center gap-2 text-white font-bold text-2xl mb-4">
            <Prescription size={32} weight="fill" className="text-emerald-500" />
            <span>FarmaViva</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Sua farmácia online de confiança. Cuidado, saúde e bem-estar entregues diretamente na sua porta.
          </p>
          <div className="flex gap-4 text-white">
            <a href="#" className="hover:text-emerald-500 transition-colors">
              <FacebookLogo size={24} weight="fill" />
            </a>
            <a href="#" className="hover:text-emerald-500 transition-colors">
              <InstagramLogo size={24} weight="fill" />
            </a>
            <a href="#" className="hover:text-emerald-500 transition-colors">
              <TwitterLogo size={24} weight="fill" />
            </a>
          </div>
        </div>

        {/* Links: Categorias */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Categorias</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Medicamentos</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Beleza & Higiene</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Infantil</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Suplementos</a></li>
          </ul>
        </div>

        {/* Links: Ajuda */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Ajuda</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Fale Conosco</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Dúvidas Frequentes</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Políticas de Entrega</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacidade</a></li>
          </ul>
        </div>

        {/* Payment & Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Formas de Pagamento</h3>
          <div className="flex gap-3 text-white mb-6">
            <CreditCard size={32} weight="fill" className="text-gray-600" />
            <Bank size={32} weight="fill" className="text-gray-600" />
            <span className="text-xs bg-gray-800 px-2 py-1 rounded text-white self-center">PIX</span>
          </div>
          <h3 className="text-white font-semibold mb-2 text-sm">Central de Atendimento</h3>
          <p className="text-sm">0800 123 4567</p>
          <p className="text-sm">atendimento@farmaviva.com.br</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 py-6 text-sm text-center">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {currentYear} FarmaViva. Todos os direitos reservados.</p>
          <p className="text-xs text-gray-600">
            FarmaViva S.A. | CNPJ: 00.000.000/0001-00 | Rua da Saúde, 123, Centro - SP
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
