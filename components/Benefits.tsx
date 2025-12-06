import React from 'react';
import { Flame, Zap, Droplets, EyeOff, Diamond, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

export const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <Flame size={40} className="text-orange-500" />,
      title: "Barriga menor no primeiro uso",
      desc: "Compressão imediata que modela sua cintura."
    },
    {
      icon: <Zap size={40} className="text-yellow-500" />,
      title: "Queima 5X mais rápida",
      desc: "Acelera o metabolismo basal e a termogênese."
    },
    {
      icon: <Droplets size={40} className="text-blue-500" />,
      title: "Suor explosivo e instantâneo",
      desc: "Elimina a retenção de líquidos rapidamente."
    },
    {
      icon: <EyeOff size={40} className="text-gray-500" />,
      title: "Discreta e confortável",
      desc: "Use por baixo de qualquer roupa sem ninguém notar."
    },
    {
      icon: <Diamond size={40} className="text-purple-500" />,
      title: "Autoestima renovada",
      desc: "Sinta-se confiante novamente com seu corpo."
    },
    {
      icon: <ShieldCheck size={40} className="text-green-500" />,
      title: "Risco zero",
      desc: "Pague somente na entrega em sua casa."
    }
  ];

  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-black text-center text-gray-900 mb-12 uppercase">
          Benefícios <span className="text-brand-orange">Surreais</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {benefits.map((item, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow flex flex-col items-center text-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button href="#agendar" variant="secondary" className="px-10 py-4 text-xl">
            Experimente Agora Mesmo!
          </Button>
        </div>
      </div>
    </section>
  );
};