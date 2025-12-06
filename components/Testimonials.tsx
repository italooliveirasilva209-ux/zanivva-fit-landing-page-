import React from 'react';
import { Star, Truck, Users, ThumbsUp } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 border-b border-gray-200 pb-12">
          <div className="flex flex-col items-center text-center">
            <Users className="text-brand-orange mb-2" size={32} />
            <span className="text-3xl font-black text-gray-900">6000+</span>
            <span className="text-gray-500">Clientes Transformados</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <ThumbsUp className="text-brand-orange mb-2" size={32} />
            <span className="text-3xl font-black text-gray-900">99.4%</span>
            <span className="text-gray-500">De Satisfação</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Truck className="text-brand-orange mb-2" size={32} />
            <span className="text-3xl font-black text-gray-900">24h</span>
            <span className="text-gray-500">Entrega Rápida</span>
          </div>
        </div>

        <h2 className="text-4xl font-black text-center text-gray-900 mb-12">
          O QUE DIZEM NOSSOS CLIENTES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                   <Star 
                    key={i} 
                    size={16} 
                    className={`${i < Math.floor(t.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                   />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border-2 border-brand-orange object-cover" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <span className="text-xs text-green-600 font-bold flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Compra Verificada
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};