import React from 'react';
import { Button } from './Button';
import { Clock, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-brand-dark">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Homem treinando" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/60 to-brand-dark"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center">
        <div className="inline-block bg-orange-600/20 border border-orange-500/50 rounded-full px-4 py-1 mb-6">
          <span className="text-orange-400 font-bold uppercase text-xs tracking-widest">
            Tecnologia Japonesa de Compressão
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          🔥 QUEIMA GORDURA <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">
            5X MAIS RÁPIDO
          </span>
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl font-light">
          O atalho mais rápido para <strong className="text-white font-bold">secar a barriga</strong> sem mudar a sua rotina.
          <br />
          <span className="text-brand-orange">Tecnologia efeito sauna:</span> elimine gordura até em repouso.
        </h2>

        <div className="flex flex-col md:flex-row gap-4 items-center mb-10 w-full md:w-auto">
          <Button href="#agendar" pulse fullWidth className="md:w-auto text-xl shadow-orange-500/50">
            🔥 AGENDAR AGORA MESMO
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-6 text-sm text-gray-400 font-medium">
          <div className="flex items-center gap-2">
            <Clock className="text-brand-orange" size={20} />
            <span>Agende Agora e pague só quando receber</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-green-500" size={20} />
            <span>Garantia de Satisfação</span>
          </div>
        </div>
      </div>
    </section>
  );
};