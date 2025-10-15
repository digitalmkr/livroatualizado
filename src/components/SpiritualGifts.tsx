import React from 'react';
import { Key, Sun, Flame } from 'lucide-react';

const SpiritualGifts: React.FC = () => {
  const gifts = [
    {
      icon: Key,
      title: "O Código Secreto das 7 Chaves de Proteção",
      description: "Desvende os mistérios das 7 chaves sagradas que abrem os portais da proteção divina."
    },
    {
      icon: Sun,
      title: "O Ritual das 7 Madrugadas",
      description: "O poderoso ritual que deve ser feito ao amanhecer para atrair prosperidade e abundância."
    },
    {
      icon: Flame,
      title: "O Segredo da Vela Azul",
      description: "Aprenda o ritual ancestral da vela azul para purificação espiritual e paz interior."
    }
  ];

  return (
    <section className="py-20 bg-mystical-blue relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-golden/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-mystical text-golden mb-6">
            🎁 3 Presentes Espirituais
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Bônus exclusivos que complementam sua jornada espiritual
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {gifts.map((gift, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-deep-blue to-mystical-blue p-8 rounded-xl border-2 border-golden/30 hover:border-golden transition-all duration-300 hover:transform hover:scale-105 group"
            >
              {/* Brilho dourado no hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-golden/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-r from-golden to-soft-golden p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <gift.icon className="text-mystical-blue" size={32} />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 text-center leading-tight">
                  {gift.title}
                </h3>
                
                <p className="text-gray-300 text-center leading-relaxed">
                  {gift.description}
                </p>

                <div className="mt-6 text-center">
                  <span className="inline-block bg-golden/20 text-golden px-4 py-2 rounded-full text-sm font-semibold">
                    Bônus Exclusivo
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

export default SpiritualGifts;