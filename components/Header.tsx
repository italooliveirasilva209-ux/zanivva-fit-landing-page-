import React, { useState } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Início", href: "#hero" },
    { name: "Benefícios", href: "#beneficios" },
    { name: "Antes & Depois", href: "#antes-depois" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Pacotes", href: "#pacotes" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-brand-dark/95 backdrop-blur-sm text-white shadow-md border-b border-gray-800">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-black italic tracking-tighter text-brand-orange">
          ZANIVVA<span className="text-white"> FIT</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-sm font-medium hover:text-brand-orange transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* CTA Button Desktop */}
        <div className="hidden md:block">
          <a 
            href="#agendar" 
            className="flex items-center gap-2 bg-brand-orange hover:bg-orange-700 text-white px-5 py-2 rounded-full font-bold text-sm transition-transform hover:scale-105"
          >
            <ShoppingCart size={18} />
            AGENDAR PEDIDO
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-dark border-t border-gray-800 absolute w-full">
          <div className="flex flex-col p-4 space-y-4">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                className="text-lg font-medium hover:text-brand-orange"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a 
              href="#agendar" 
              className="bg-brand-orange text-white text-center py-3 rounded-lg font-bold"
              onClick={() => setIsOpen(false)}
            >
              AGENDAR PEDIDO
            </a>
          </div>
        </div>
      )}
    </header>
  );
};