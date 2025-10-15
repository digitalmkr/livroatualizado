import React from 'react';
import { Shield, CheckCircle } from 'lucide-react';

const Guarantee: React.FC = () => {
  return (
    <section className="py-16 bg-mystical-blue">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-600/20 backdrop-blur-sm p-8 rounded-2xl border-2 border-green-400/30 text-center hover:border-green-400/50 transition-colors duration-300">
            <div className="flex justify-center mb-6">
              <div className="bg-green-500 p-4 rounded-full">
                <Shield className="text-white" size={32} />
              </div>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              🛡️ Garantia de 7 Dias
            </h3>

            <p className="text-lg text-gray-200 mb-6 leading-relaxed">
              Se por qualquer motivo você não ficar completamente satisfeito com as 
              <span className="text-green-400 font-semibold"> Rezas e Benzimentos dos Antigos</span>, 
              devolvemos 100% do seu investimento em até 7 dias.
            </p>

            <div className="flex justify-center items-center space-x-2 text-green-400">
              <CheckCircle size={20} />
              <span className="font-semibold">Sem perguntas, sem complicações</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;