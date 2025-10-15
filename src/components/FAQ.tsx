import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Como recebo o material após a compra?",
      answer: "Imediatamente após a confirmação do pagamento, você receberá um email com o link para download do eBook e acesso aos bônus. O material estará disponível 24 horas por dia."
    },
    {
      question: "As rezas e benzimentos realmente funcionam?",
      answer: "Sim! Estas orações foram passadas de geração em geração e já transformaram a vida de milhares de pessoas. A fé e a tradição têm um poder imenso quando praticadas com sinceridade."
    },
    {
      question: "Preciso ter conhecimento prévio para usar?",
      answer: "Não é necessário nenhum conhecimento prévio. O material é completo e didático, explicando passo a passo como realizar cada reza e benzimento de forma correta."
    },
    {
      question: "Posso usar no celular ou tablet?",
      answer: "Sim! O eBook é compatível com todos os dispositivos: celular, tablet, computador e pode ser lido offline após o download."
    },
    {
      question: "A oferta de R$ 19,90 é por tempo limitado?",
      answer: "Sim, esta é uma promoção especial. O valor normal é R$ 49,90, mas por tempo limitado você pode adquirir por apenas R$ 19,90."
    },
    {
      question: "Como funciona a garantia de 7 dias?",
      answer: "Se não ficar satisfeito com o conteúdo, basta solicitar o reembolso em até 7 dias e devolvemos 100% do valor pago, sem perguntas."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-deep-blue to-mystical-blue">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-mystical text-golden mb-6">
              ❓ Dúvidas Frequentes
            </h2>
            <p className="text-xl text-gray-200">
              Respostas para as principais perguntas sobre as Rezas e Benzimentos dos Antigos
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-mystical-blue/80 to-deep-blue/80 backdrop-blur-sm rounded-lg border border-golden/20 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-golden/10 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-golden pr-4">
                    {faq.question}
                  </h3>
                  <div className="text-golden flex-shrink-0">
                    {openIndex === index ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </div>
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-200 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;