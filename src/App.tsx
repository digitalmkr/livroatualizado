import { useState } from 'react';
import {
  Shield,
  Heart,
  Sparkles,
  BookOpen,
  Star,
  CheckCircle2,
  ChevronDown,
  Flame,
  Moon,
  Sun,
  Key,
  Gift,
  Lock,
  Zap
} from 'lucide-react';

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Como vou receber o material?",
      answer: "Após a confirmação do pagamento, você receberá imediatamente um e-mail com o link para download do eBook completo em formato PDF, podendo acessar de qualquer dispositivo."
    },
    {
      question: "Preciso ter experiência com rezas e benzimentos?",
      answer: "Não! O material foi desenvolvido para pessoas de todos os níveis. Todas as rezas e benzimentos vêm com instruções detalhadas e fáceis de seguir."
    },
    {
      question: "As rezas realmente funcionam?",
      answer: "Essas são rezas e benzimentos passados de geração em geração, testados e aprovados por milhares de pessoas ao longo dos anos. O poder da fé e da tradição é imenso."
    },
    {
      question: "A garantia é mesmo válida?",
      answer: "Sim! Você tem 7 dias completos para experimentar o material. Se não ficar satisfeito, devolvemos 100% do seu investimento sem perguntas."
    },
    {
      question: "Posso compartilhar com minha família?",
      answer: "Sim! Você pode usar as rezas e benzimentos com sua família. No entanto, pedimos que não redistribua o material digitalmente por respeito ao trabalho realizado."
    }
  ];

  // SEU LINK DE PAGAMENTO
  const paymentLink = "https://pay.cakto.com.br/uapcq6k_608412";

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white relative overflow-hidden">
      {/* Starry Background Effect */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-200 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Moon className="w-8 h-8 text-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Sun className="w-8 h-8 text-yellow-400" />
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
                  Rezas e Benzimentos
                </span>
                <br />
                <span className="text-white">dos Antigos</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
                As poderosas orações e benzimentos passados de geração em geração para atrair proteção, cura e prosperidade.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {/* 1º BOTÃO CTA (ADICIONADO O LINK) */}
                <a 
                  href={paymentLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-900 font-bold text-lg px-10 py-4 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-200 text-center"
                >
                  Adquirir Sabedoria
                </a>
                
                {/* 2º BOTÃO CTA (ADICIONADO O LINK) */}
                <a 
                  href={paymentLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-slate-900 font-bold text-lg px-10 py-4 rounded-full transition-all duration-200 text-center"
                >
                  Aproveitar Oferta
                </a>
              </div>

              <div className="flex items-center gap-2 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400" />
                ))}
                <span className="text-gray-300 ml-2">Mais de 5.000 vidas transformadas</span>
              </div>
            </div>

            {/* Right Content - Product Mockup */}
            <div className="relative">
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-yellow-500/20 to-amber-600/20 backdrop-blur-sm border-2 border-yellow-500/50 rounded-3xl p-8 shadow-2xl">
                  <div className="flex items-center justify-center gap-6">
                    {/* Phone and Tablet Mockup Image */}
                    <div className="relative">
                      <img
                        src="/ChatGPT Image 10 de out. de 2025, 16_25_09 copy.png"
                        alt="Rezas e Benzimentos - Mockup Digital"
                        className="w-full h-auto max-w-md rounded-2xl shadow-2xl"
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-amber-500 rounded-full blur-3xl opacity-30 animate-pulse delay-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O Que Você Vai Descobrir */}
      <section className="relative container mx-auto px-4 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
            O Que Você Vai Descobrir
          </span>
        </h2>
        <p className="text-center text-gray-400 mb-12 text-lg">Sabedoria ancestral ao seu alcance</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              icon: Shield,
              color: "from-blue-500 to-blue-700",
              iconColor: "text-blue-400",
              title: "Rezas de Proteção Espiritual",
              description: "Orações poderosas para proteger você e sua família de energias negativas"
            },
            {
              icon: Heart,
              color: "from-pink-500 to-rose-700",
              iconColor: "text-pink-400",
              title: "Benzimentos Tradicionais",
              description: "Benzimentos autênticos para cura física, emocional e espiritual"
            },
            {
              icon: Sparkles,
              color: "from-purple-500 to-purple-700",
              iconColor: "text-purple-400",
              title: "Simpatias Antigas",
              description: "Simpatias testadas e aprovadas para amor, prosperidade e sorte"
            },
            {
              icon: Flame,
              color: "from-orange-500 to-red-700",
              iconColor: "text-orange-400",
              title: "O Poder da Fé Popular",
              description: "Entenda a força da fé e como potencializar suas orações"
            }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`w-8 h-8 ${item.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold text-yellow-400 mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Presentes Espirituais */}
      <section className="relative container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Gift className="w-16 h-16 text-yellow-400 mx-auto mb-4 animate-bounce" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
                3 Presentes Espirituais
              </span>
            </h2>
            <p className="text-gray-400 text-lg">Bônus exclusivos inclusos no seu investimento</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Key,
                title: "O Código Secreto das 7 Chaves de Proteção",
                description: "Um ritual ancestral poderoso para blindagem espiritual completa",
                image: "/Segredo.png"
              },
              {
                icon: Sun,
                title: "O Ritual das 7 Madrugadas",
                description: "Prática milenar para renovação energética e abertura de caminhos",
                image: "/ritual.png"
              },
              {
                icon: Flame,
                title: "O Segredo da Vela Azul",
                description: "Aprenda a usar o poder das velas para manifestar seus desejos",
                image: "/vela1.png"
              }
            ].map((bonus, index) => (
              <div
                key={index}
                className="relative bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-yellow-500 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-yellow-500/30 transition-all duration-300"
              >
                <div className="absolute top-4 right-4 z-10 bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-xs font-bold">
                  BÔNUS {index + 1}
                </div>
                <div className="relative h-64 overflow-hidden bg-slate-900/50 flex items-center justify-center p-6">
                  <img
                    src={bonus.image}
                    alt={bonus.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-8">
                  <bonus.icon className="w-12 h-12 text-yellow-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-3 leading-tight">{bonus.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{bonus.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="relative container mx-auto px-4 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
            Vidas Transformadas
          </span>
        </h2>
        <p className="text-center text-gray-400 mb-12 text-lg">Veja o que dizem quem já recebeu</p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Dona Maria Aparecida",
              age: "67 anos",
              text: "Essas rezas salvaram minha família! Consegui afastar energias ruins da minha casa e hoje vivemos em paz. Gratidão eterna!",
              photo: "/1155116P1 copy.jpg"
            },
            {
              name: "José Carlos",
              age: "54 anos",
              text: "Minha mãe fazia esses benzimentos e depois que ela partiu, perdi tudo. Encontrar esse material foi reencontrar minhas raízes e minha fé.",
              photo: "/ad12c6f097e183c9b50c81bb5ead9483.webp"
            },
            {
              name: "Francisca Santos",
              age: "72 anos",
              text: "Uso as rezas todos os dias. Minha saúde melhorou, meus filhos prosperaram. Esse conhecimento não tem preço!",
              photo: "/bebel.jpg"
            }
          ].map((testimonial, index) => (
            <div
              key={index}
              className="bg-slate-800/70 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 hover:border-yellow-500 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.photo}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-yellow-400"
                />
                <div>
                  <div className="text-yellow-400 font-bold text-lg">{testimonial.name}</div>
                  <div className="text-gray-500 text-sm">{testimonial.age}</div>
                </div>
              </div>

              <p className="text-gray-300 italic mb-4 leading-relaxed">"{testimonial.text}"</p>

              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Investimento Simbólico */}
      <section className="relative container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Investimento Simbólico
            </span>
          </h2>
          <p className="text-center text-gray-400 mb-10 text-lg">Acesso completo por um valor especial</p>

          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/30 to-amber-500/30 blur-3xl rounded-3xl"></div>

            <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 border-3 border-yellow-500 rounded-3xl p-10 shadow-2xl">
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-900 px-6 py-2 rounded-full font-bold text-sm mb-6 animate-pulse">
                  🔥 OFERTA EXCLUSIVA
                </div>

                <div className="mb-4">
                  <div className="text-gray-500 line-through text-2xl mb-2">De R$ 49,90</div>
                  <div className="text-7xl font-bold mb-2">
                    <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
                      R$ 19,90
                    </span>
                  </div>
                  <div className="text-gray-400 text-lg">Pagamento único</div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  "eBook completo em PDF de alta qualidade",
                  "Mais de 100 rezas e benzimentos autênticos",
                  "Instruções detalhadas passo a passo",
                  "3 bônus espirituais exclusivos",
                  "Acesso imediato após a compra",
                  "Suporte dedicado via e-mail",
                  "Atualizações gratuitas vitalícias",
                  "Garantia incondicional de 7 dias"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4 bg-slate-800/50 rounded-xl p-4 hover:bg-slate-800 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-gray-200 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* 3º BOTÃO CTA (ADICIONADO O LINK) */}
              <a 
                href={paymentLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-900 font-bold text-xl px-12 py-6 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-200 uppercase flex items-center justify-center gap-3"
              >
                <Lock className="w-6 h-6" />
                Adquirir Sabedoria
              </a>

              <div className="text-center mt-6">
                <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
                  <Shield className="w-4 h-4" />
                  Pagamento 100% seguro e criptografado
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="relative py-16 my-16">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 to-teal-900/50 backdrop-blur-sm"></div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500 blur-2xl opacity-50 animate-pulse"></div>
                <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 border-4 border-emerald-300 flex items-center justify-center shadow-2xl">
                  <Shield className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Garantia de 7 Dias
            </h2>
            <p className="text-xl text-emerald-50 mb-6 leading-relaxed max-w-3xl mx-auto">
              Experimente todas as rezas e benzimentos por 7 dias completos. Se por qualquer motivo não ficar satisfeito,
              devolvemos 100% do seu investimento.
            </p>
            <p className="text-lg text-emerald-100 mb-8">
              Sem perguntas. Sem burocracia. Nosso compromisso é com sua satisfação e transformação espiritual.
            </p>

            <div className="flex items-center justify-center gap-2 text-emerald-200">
              <Zap className="w-5 h-5" />
              <span className="font-semibold">Risco zero para você</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-blue-950/80"></div>

        <div className="relative container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Dúvidas Frequentes
            </span>
          </h2>
          <p className="text-center text-gray-400 mb-12 text-lg">Tire suas dúvidas antes de começar</p>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-800/70 backdrop-blur-sm border border-yellow-500/30 rounded-2xl overflow-hidden hover:border-yellow-500 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-700/50 transition-colors"
                >
                  <span className="text-lg font-bold text-yellow-400 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-yellow-400 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-8 pb-6 text-gray-300 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Comece Sua Jornada Espiritual
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Agora Mesmo
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Milhares de pessoas já transformaram suas vidas. Você será o próximo?
          </p>

          {/* 4º BOTÃO CTA (ADICIONADO O LINK) */}
          <a 
            href={paymentLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-900 font-bold text-xl px-16 py-6 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-200 uppercase inline-block"
          >
            Adquirir Sabedoria
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-slate-800/50 py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex justify-center items-center gap-3 mb-6">
              <Moon className="w-10 h-10 text-yellow-400" />
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
              <Sun className="w-10 h-10 text-yellow-400" />
            </div>

            <h3 className="text-2xl font-bold text-yellow-400 mb-4">Rezas e Benzimentos dos Antigos</h3>

            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Preservando e compartilhando a sabedoria espiritual de nossos ancestrais
            </p>

            <div className="text-sm text-gray-500 space-y-2 mb-8">
              <p>© 2025 Rezas e Benzimentos dos Antigos</p>
              <p>Todos os direitos reservados</p>
            </div>

            <div className="flex justify-center gap-8 text-sm text-gray-500">
              <a href="#" className="hover:text-yellow-400 transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-yellow-400 transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-yellow-400 transition-colors">Contato</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;