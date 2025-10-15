import React from 'react';
import { Shield, Heart, Sparkles, Users } from 'lucide-react';

const WhatYouWillDiscover: React.FC = () => {
  const discoveries = [
    {
      icon: Shield,
      title: "Rezas de Proteção Espiritual",
      description: "Orações poderosas para afastar energias negativas e proteger sua família",
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: Heart,
      title: "Benzimentos Tradicionais", 
      description: "Benzimentos sagrados utilizados há gerações para cura e bem-estar",
      color: "from-red-500 to-pink-600"
    },
    {
      icon: Sparkles,
      title: "Simpatias Antigas",
      description: "Rituais ancestrais para atrair prosperidade e realizar desejos",
      color: "from-yellow-500 to-orange-600"
    },
    {
      icon: Users,
      title: "O Poder da Fé Popular",
      description: "A força da tradição e da fé transmitida pelos nossos antepassados",
      color: "from-green-500 to-emerald-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-deep-blue to-mystical-blue">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-mystical text-golden mb-6">
            O Que Você Vai Descobrir
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Conheça os segredos espirituais que transformarão sua vida e de sua família
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {discoveries.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-deep-blue/80 to-mystical-blue/80 backdrop-blur-sm p-6 rounded-xl border border-golden/20 hover:border-golden/40 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              <div className={`inline-flex p-3 rounded-full bg-gradient-to-r ${item.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="text-white" size={24} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">
                {item.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouWillDiscover;