import React from 'react';
import { PACKAGES } from '../constants';

interface PricingProps {
  selectedPackage: number;
  onSelect: (id: number) => void;
}

export const Pricing: React.FC<PricingProps> = ({ selectedPackage, onSelect }) => {
  return (
    <section id="pacotes" className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-black text-center text-white mb-2">PACOTES DISPONÍVEIS</h2>
        <p className="text-center text-orange-400 font-bold mb-12 uppercase tracking-widest animate-pulse">
          Descontos de até 44% OFF válidos somente esta semana
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) => {
             const isSelected = selectedPackage === pkg.id;
             const isBestValue = pkg.bestValue;

             return (
              <div 
                key={pkg.id}
                onClick={() => onSelect(pkg.id)}
                className={`
                  relative cursor-pointer rounded-2xl p-6 transition-all duration-300 border-2
                  ${isSelected ? 'bg-white border-brand-orange scale-105 z-10 shadow-[0_0_30px_rgba(255,87,34,0.4)]' : 'bg-gray-800 border-gray-700 hover:border-gray-500 text-gray-300'}
                `}
              >
                {isBestValue && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                    MAIS VENDIDO
                  </div>
                )}

                <div className="text-center mb-4">
                  <h3 className={`text-2xl font-black mb-2 ${isSelected ? 'text-gray-900' : 'text-white'}`}>
                    {pkg.items} PEÇA{pkg.items > 1 ? 'S' : ''}
                  </h3>
                  <div className="text-sm line-through opacity-60 mb-1">
                    de R$ {pkg.originalPrice.toFixed(2).replace('.', ',')}
                  </div>
                  <div className={`text-3xl font-black ${isSelected ? 'text-brand-orange' : 'text-white'}`}>
                    R$ {pkg.price.toFixed(2).replace('.', ',')}
                  </div>
                </div>

                <div className={`text-center text-sm font-medium py-2 rounded-lg mb-4 ${isSelected ? 'bg-green-100 text-green-800' : 'bg-gray-700'}`}>
                   Frete Grátis
                </div>

                <button className={`w-full py-3 rounded-lg font-bold transition-colors ${isSelected ? 'bg-brand-orange text-white hover:bg-orange-700' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  {isSelected ? 'SELECIONADO' : 'SELECIONAR'}
                </button>
              </div>
             );
          })}
        </div>
        
        <div className="text-center mt-12">
            <a href="#agendar" className="inline-block bg-green-600 text-white font-bold py-4 px-12 rounded-full text-lg shadow-lg hover:bg-green-700 transition-colors animate-bounce">
              APROVEITAR OFERTA AGORA
            </a>
        </div>
      </div>
    </section>
  );
};