import React from 'react';
import { Facebook, Instagram, Phone, Mail, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-3xl font-black italic tracking-tighter text-brand-orange mb-6">
              REGATA<span className="text-white"> SAUNA X5</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Tecnologia avançada para potencializar seus resultados e transformar sua autoestima. 
              Entregamos qualidade e confiança em todo o Brasil.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Menu Rápido</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#hero" className="hover:text-brand-orange transition-colors">Início</a></li>
              <li><a href="#beneficios" className="hover:text-brand-orange transition-colors">Benefícios</a></li>
              <li><a href="#antes-depois" className="hover:text-brand-orange transition-colors">Resultados</a></li>
              <li><a href="#pacotes" className="hover:text-brand-orange transition-colors">Pacotes & Preços</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Contato</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-orange" />
                (38) 98422-4033
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-orange" />
                suporte@saunax5.com.br
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-brand-orange" />
                Seg - Sex: 08h às 18h
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Redes Sociais</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-brand-orange transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-brand-orange transition-colors">
                <Facebook size={24} />
              </a>
            </div>
            <div className="mt-8 text-xs text-gray-500">
              Montes Claros - MG
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Regata Sauna X5. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};