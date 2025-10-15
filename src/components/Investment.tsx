import React from 'react';
import { Check, Clock, Gift } from 'lucide-react';

const Investment: React.FC = () => {
  const benefits = [
    "Acesso completo a todas as rezas e benzimentos",
    "3 bônus espirituais exclusivos",
    "Suporte para dúvidas espirituais",
    "Atualizações gratuitas por 1 ano",
    "Acesso imediato após a compra",
    "Compatível com celular, tablet e computador"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-deep-blue to-mystical-blue relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-golden/5 via-transparent to-golden/5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-mystical text-golden mb-6">
              💫 Investimento Simbólico
            </h2>
            <p className="text-xl text-gray-200">
              Uma oportunidade única de transformar sua vida espiritual
            </p>
          </div>

          <div className="bg-gradient-to-br from-mystical-blue/80 to-deep-blue/80 backdrop-blur-sm p-8 md:p-12 rounded-2xl border-2 border-golden/30 shadow-2xl animate-pulse-golden">
            {/* Preço */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <Clock className="text-golden mr-2" size={24} />
                <span className="text-golden font-semibold">Oferta por Tempo Limitado</span>
              </div>
              
              <div className="mb-6">
                <span className="text-2xl text-gray-400 line-through">De R$ 49,90</span>
                <div className="text-5xl md:text-6xl font-bold text-golden mb-2">
                  R$ 19,90
                </div>
                <p className="text-gray-300">Pagamento único • Acesso vitalício</p>
              </div>
            </div>

            {/* Benefits */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="bg-green-500 rounded-full p-1 flex-shrink-0">
                    <Check className="text-white" size={16} />
                  </div>
                  <span className="text-gray-200">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <button className="w-full md:w-auto bg-gradient-to-r from-golden to-soft-golden text-mystical-blue px-12 py-6 rounded-lg font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 mb-4">
                <Gift className="inline mr-2" size={24} />
                Quero Receber Agora
              </button>
              <p className="text-sm text-gray-400">
                🔒 Pagamento 100% seguro • Entrega instantânea
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Investment;