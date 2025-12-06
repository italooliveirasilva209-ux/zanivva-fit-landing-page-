import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from './Button';

export const TargetAudience: React.FC = () => {
  const points = [
    "Está cansado da barriga que transborda",
    "Quer queimar gordura sem esforço extra",
    "Sente vergonha do corpo na praia ou piscina",
    "Já tentou treinos e dietas sem sucesso",
    "Quer acelerar resultados da academia",
    "Deseja recuperar confiança e autoestima"
  ];

  return (
    <section className="py-20 bg-brand-dark text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold text-brand-orange tracking-widest uppercase mb-2">Ideal Para Você</h2>
            <h3 className="text-4xl font-black mb-6">A Regata Sauna X5 é perfeita para quem:</h3>
            
            <div className="space-y-4 mb-8">
              {points.map((point, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-gray-800/50 p-4 rounded-lg border-l-4 border-brand-orange">
                  <CheckCircle2 className="text-brand-orange shrink-0" />
                  <span className="font-medium text-lg">{point}</span>
                </div>
              ))}
            </div>

            <p className="text-gray-400 mb-8 text-lg italic">
              Se identificou? Então a Regata Sauna X5 foi feita para você.
            </p>

            <Button href="#agendar" pulse fullWidth className="lg:w-auto">
              🔥 Agendar Agora Mesmo!
            </Button>
          </div>

          <div className="lg:w-1/2 relative">
             <div className="absolute -inset-4 bg-brand-orange/20 rounded-full blur-3xl"></div>
             <img 
               src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
               alt="Homem Fitness" 
               className="relative rounded-2xl shadow-2xl border-4 border-gray-700 z-10"
             />
          </div>

        </div>
      </div>
    </section>
  );
};