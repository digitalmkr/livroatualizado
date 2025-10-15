import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Maria das Graças",
      location: "São Paulo, SP",
      text: "As rezas mudaram completamente minha vida! Sinto uma proteção constante e minha família está em harmonia.",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      stars: 5
    },
    {
      name: "José Carlos",
      location: "Rio de Janeiro, RJ", 
      text: "Incredível! Os benzimentos realmente funcionam. Meu negócio prosperou e a saúde da família melhorou muito.",
      avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      stars: 5
    },
    {
      name: "Ana Beatriz",
      location: "Minas Gerais, MG",
      text: "Essas orações antigas têm um poder inexplicável. Sinto paz e proteção todos os dias. Recomendo de coração!",
      avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      stars: 5
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-mystical-blue to-deep-blue">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-mystical text-golden mb-6">
            ✨ Depoimentos Reais
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Veja como as rezas e benzimentos transformaram a vida de milhares de pessoas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-deep-blue/90 to-mystical-blue/90 backdrop-blur-sm p-6 rounded-xl border border-golden/20 hover:border-golden/40 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-20">
                <Quote className="text-golden" size={32} />
              </div>

              {/* Stars */}
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} className="text-golden fill-current" size={20} />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-200 text-center mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* User Info */}
              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-golden/30"
                />
                <div className="text-center">
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-golden text-sm">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;