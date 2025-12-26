import React from 'react';

const products = [
  {
    id: 1,
    category: "Vestidos",
    image: "/assets/vestido_barbie_estampado.png",
    title: "Vestido Barbie Estampado",
    desc: "Viscolinho Premium com estampa exclusiva e caimento perfeito."
  },
  {
    id: 2,
    category: "Vestidos",
    image: "/assets/vestido_barbie_liso.png",
    title: "Vestido Barbie Liso",
    desc: "Elegância atemporal em Viscolinho liso de alta qualidade."
  },
  {
    id: 3,
    category: "Macacões",
    image: "/assets/macacao_charlotte.png",
    title: "Macacão Charlotte",
    desc: "Sofisticação pura com textura natural do linho."
  },
  {
    id: 4,
    category: "Conjuntos",
    image: "/assets/conjunto_helena.png",
    title: "Conjunto Helena",
    desc: "Peça versátil em Viscolinho com acabamento impecável."
  }
];

export const ProductGallery: React.FC = () => {
  return (
    <section id="colecao" className="py-24 bg-[#fffaf5]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-600 font-semibold tracking-wider uppercase text-xs tracking-[0.2em]">Curadoria Exclusiva</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-3 mb-6">A Beleza do Viscolinho</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Nossas peças não são apenas roupas, são experiências. O Viscolinho Premium oferece a textura nobre do linho com o frescor e movimento da viscose. 
            <br/><span className="font-semibold text-brand-900">É o produto que falta na sua vitrine para encantar clientes exigentes.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg aspect-[3/4] mb-4">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 duration-500"></div>
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-1000 ease-out"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-white text-sm font-medium flex items-center gap-2">
                    Solicitar fotos no WhatsApp <span className="text-xl">→</span>
                  </span>
                </div>
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs font-bold text-brand-600 uppercase tracking-wide mb-1">{product.category}</p>
                <h3 className="text-xl font-serif text-gray-900 mb-1 group-hover:text-brand-600 transition-colors">{product.title}</h3>
                <p className="text-sm text-gray-500">{product.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <button onClick={() => window.open('https://wa.me/5581984948197', '_blank')} className="inline-flex items-center gap-2 border-b-2 border-brand-900 text-brand-900 font-bold pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors uppercase tracking-widest text-sm">
             Ver Coleção Completa
           </button>
        </div>
      </div>
    </section>
  );
};