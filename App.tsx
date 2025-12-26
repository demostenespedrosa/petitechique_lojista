import React, { useState } from 'react';
import { Gem, TrendingUp, Sparkles, Star, ChevronDown, Menu, X, Check, MessageCircle } from 'lucide-react';
import { LeadForm } from './components/LeadForm';
import { ProductGallery } from './components/ProductGallery';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openWhatsApp = () => {
    window.open('https://wa.me/5581984948197?text=Olá, quero revender Petite Chique!', '_blank');
  }

  return (
    <div className="font-sans text-gray-800 antialiased scroll-smooth bg-brand-50/30">
      {/* Navbar */}
      <header className="fixed w-full z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all">
        <div className="container mx-auto px-4 py-4 flex justify-center items-center">
          <div className="flex items-center gap-3">
            <img src="/assets/logo.png" alt="Petite Chique Logo" className="w-12 h-12 rounded-full object-cover shadow-md" />
            <div>
              <span className="block text-xl font-serif font-bold text-gray-900 leading-none">Petite Chique</span>
              <span className="text-[10px] text-brand-600 uppercase tracking-[0.2em] font-medium">Atacado Premium</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-[#fff0f0] rounded-bl-[100px] -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[40%] h-[50%] bg-[#fdfbf7] rounded-tr-[100px] -z-10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm mb-8 border border-brand-100">
                <Sparkles className="w-4 h-4 text-brand-gold fill-brand-gold" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">A marca que faltava na sua loja</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 leading-[1.1] mb-6">
                Encante com <br/>
                <span className="text-brand-900 italic">Viscolinho Premium</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Leve para sua cidade a exclusividade da Petite Chique. Peças com toque de linho, caimento perfeito e margem de lucro que faz seu negócio crescer.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start text-sm font-medium text-gray-600 mb-10">
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                  <div className="bg-brand-100 p-1 rounded-full"><Check className="w-4 h-4 text-brand-600" /></div>
                  Pedido Mínimo: <strong>10 Peças Variadas</strong>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                   <div className="bg-brand-100 p-1 rounded-full"><Check className="w-4 h-4 text-brand-600" /></div>
                   Envio Rápido para Todo Brasil
                </div>
              </div>
            </div>

            <div className="w-full max-w-[420px]" id="contato">
              <LeadForm variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="diferenciais" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">Por que escolher Petite Chique?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="group p-8 rounded-3xl border border-gray-100 hover:border-brand-200 hover:shadow-xl transition duration-500 bg-brand-50/50">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition duration-500 text-brand-900">
                <Gem className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif text-gray-900">Viscolinho Premium</h3>
              <p className="text-gray-600 leading-relaxed">
                A sofisticação da textura do linho com a leveza da viscose. Suas clientes vão sentir a diferença no toque. Não encolhe e tem durabilidade superior.
              </p>
            </div>

            <div className="group p-8 rounded-3xl border border-gray-100 hover:border-brand-200 hover:shadow-xl transition duration-500 bg-white">
              <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition duration-500 text-brand-900">
                <TrendingUp className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif text-gray-900">Giro Rápido & Lucro</h3>
              <p className="text-gray-600 leading-relaxed">
                Modelagens validadas que vendem sozinhas. A qualidade Petite Chique permite markup de até 3x, garantindo saúde financeira para sua loja.
              </p>
            </div>

            <div className="group p-8 rounded-3xl border border-gray-100 hover:border-brand-200 hover:shadow-xl transition duration-500 bg-brand-50/50">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition duration-500 text-brand-900">
                <Star className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif text-gray-900">Pedido Mínimo Acessível</h3>
              <p className="text-gray-600 leading-relaxed">
                Comece com apenas <strong>10 peças variadas</strong>. Entendemos o desafio de empreender e queremos crescer junto com você.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <ProductGallery />

      {/* Testimonials */}
      <section id="depoimentos" className="py-24 bg-brand-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/3 text-white">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Parceria de Sucesso</h2>
              <p className="text-brand-100 text-lg mb-8 leading-relaxed">
                Nossas revendedoras não são apenas clientes, são parceiras. Veja o que elas dizem sobre a experiência Petite Chique.
              </p>
              <button onClick={openWhatsApp} className="bg-white text-brand-900 px-8 py-3 rounded-full font-bold hover:bg-brand-50 transition shadow-lg">
                Quero ser parceira
              </button>
            </div>

            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: "Carla S.", store: "Loja Encanto Kids", quote: "Eu estava cansada de vender 'mais do mesmo'. O Viscolinho da Petite trouxe um ar de boutique chic para minha loja." },
                { name: "Mariana L.", store: "Mundo Rosa", quote: "O pedido mínimo de 10 peças salvou meu começo. Consegui montar uma grade linda sem gastar muito. Vendi tudo em 3 dias!" },
                { name: "Beatriz M.", store: "Mamãe Empreende", quote: "O atendimento no WhatsApp é incrível. Elas mandam vídeos reais das peças, me senti muito segura para comprar." },
                { name: "Fernanda O.", store: "Little Princess", quote: "A qualidade da costura é impecável. Minhas clientes elogiam o acabamento e sempre voltam para buscar a nova coleção." }
              ].map((t, i) => (
                <div key={i} className="bg-white p-8 rounded-xl shadow-lg hover:-translate-y-1 transition duration-300">
                  <div className="flex gap-1 mb-4 text-brand-gold">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="mb-4 text-gray-600 italic font-serif text-lg leading-relaxed">"{t.quote}"</p>
                  <div>
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">{t.store}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <span className="text-brand-600 font-bold uppercase tracking-widest text-xs">Tire suas Dúvidas</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mt-2">Perguntas Frequentes</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { q: "Qual o pedido mínimo?", a: "Para facilitar para quem está começando, nosso pedido mínimo é de apenas 10 peças, que podem ser variadas entre modelos e tamanhos." },
              { q: "O que é Viscolinho?", a: "É um tecido premium que combina fibras de viscose e linho. Ele tem a aparência rústica e sofisticada do linho, mas com o toque macio e o caimento fluido da viscose. É fresco e amassa menos que o linho puro." },
              { q: "Como faço para comprar?", a: "Todo nosso atendimento é pelo WhatsApp. Você clica no botão, fala com uma consultora, recebe o catálogo em PDF e monta seu pedido com ajuda personalizada." },
              { q: "Vocês vendem para CPF?", a: "Sim! Acreditamos no empreendedorismo feminino. Você pode comprar com CPF para revender, basta atingir o mínimo de 10 peças." },
              { q: "Qual o prazo de envio?", a: "Trabalhamos com pronta entrega. Após a confirmação do pagamento, seu pedido é conferido e enviado em até 24 horas úteis." }
            ].map((item, i) => (
              <details key={i} className="group bg-white border border-gray-100 rounded-2xl open:shadow-lg transition-all duration-300 overflow-hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between p-6 font-medium text-lg text-gray-900 hover:bg-gray-50 transition">
                  {item.q}
                  <span className="transition group-open:rotate-180 bg-brand-50 p-1 rounded-full text-brand-900">
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </summary>
                <div className="px-6 pb-8 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 bg-[#2d2a2a] relative overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="flex-1 text-white text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Pronta para elevar o nível da sua loja?</h2>
            <p className="text-gray-300 text-xl mb-8 max-w-xl">
              Não deixe para depois. O estoque de Viscolinho é limitado e as estampas são exclusivas. Garanta as melhores peças agora.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#2d2a2a] bg-gray-200 overflow-hidden">
                        <img src={`https://picsum.photos/100/100?random=${i+20}`} alt="Consultora" />
                    </div>
                  ))}
                </div>
                <div className="text-left">
                    <p className="text-sm font-bold text-white">Consultoras Online</p>
                    <p className="text-xs text-green-400 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Respondendo agora</p>
                </div>
            </div>
          </div>
          <div className="w-full md:w-[450px]">
            <LeadForm variant="footer" />
          </div>
        </div>
      </section>

      <footer className="bg-[#1a1818] text-gray-500 py-10 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
            <span className="text-2xl font-serif font-bold text-white">Petite Chique</span>
          </div>
          <p className="mb-6 text-sm max-w-md mx-auto">Moda infantil atemporal em Viscolinho Premium. Feito com amor para empreendedoras de sucesso.</p>
          <p className="text-xs">© {new Date().getFullYear()} Petite Chique Atacado. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;