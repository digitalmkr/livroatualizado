import React from 'react';
import { Star, Smartphone, BookOpen } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="relative min-h-screen flex items-center justify-center py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Texto Principal */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <Star className="text-golden mr-2" size={32} />
              <Star className="text-light-golden mr-2" size={24} />
              <Star className="text-golden" size={32} />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-mystical text-white mb-6 leading-tight">
              Rezas e Benzimentos
              <span className="block text-golden">dos Antigos</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              As poderosas orações e benzimentos passados de geração em geração 
              para atrair <span className="text-golden">proteção</span>, 
              <span className="text-golden"> cura</span> e 
              <span className="text-golden"> prosperidade</span>.
            </p>
            
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center lg:justify-start">
              <button className="w-full sm:w-auto bg-gradient-to-r from-golden to-soft-golden text-mystical-blue px-8 py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 animate-pulse-golden">
                🔮 Quero Acessar Agora
              </button>
              <button className="w-full sm:w-auto border-2 border-golden text-golden px-8 py-4 rounded-lg font-bold text-lg hover:bg-golden hover:text-mystical-blue transition-all duration-300">
                ⭐ Aproveitar Oferta
              </button>
            </div>
          </div>
          
          {/* Mockup do Produto */}
          <div className="relative flex justify-center items-center">
            <div className="relative animate-float group">
              <img
                src="/ChatGPT Image 10 de out. de 2025, 16_25_09.png"
                alt="Rezas e Benzimentos dos Antigos - eBook em dispositivos"
                className="w-full max-w-lg rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500 border-2 border-golden/30 hover:border-golden hover:shadow-golden/50"
              />
              
              {/* Overlay com brilho dourado */}
              <div className="absolute inset-0 bg-gradient-to-br from-golden/20 via-transparent to-golden/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;