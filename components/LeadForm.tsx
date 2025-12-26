import React from 'react';
import { MessageCircle, ArrowRight, Download, Clock, Star } from 'lucide-react';

export const LeadForm: React.FC<{ variant?: 'hero' | 'footer' }> = ({ variant = 'hero' }) => {
  
  const handleWhatsAppClick = () => {
    // Link genérico para WhatsApp
    window.open('https://wa.me/5581984948197?text=Olá! Vim pelo site da Petite Chique e gostaria de ver o catálogo de atacado.', '_blank');
  };

  const isHero = variant === 'hero';

  return (
    <div className={`relative overflow-hidden p-8 rounded-2xl transition-all duration-300 border ${
      isHero 
        ? 'bg-white shadow-2xl border-brand-100' 
        : 'bg-white/10 backdrop-blur-md border-white/20 text-white'
    }`}>
      {isHero && (
        <div className="absolute top-0 right-0 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
          RESPOSTA IMEDIATA
        </div>
      )}

      <div className="flex flex-col h-full justify-between">
        <div>
          <h3 className={`text-2xl font-serif font-bold mb-3 ${isHero ? 'text-gray-900' : 'text-white'}`}>
            {isHero ? 'Solicite o Catálogo VIP' : 'Fale com uma Consultora'}
          </h3>
          <p className={`mb-6 text-sm leading-relaxed ${isHero ? 'text-gray-600' : 'text-brand-50'}`}>
            Não preencha formulários chatos. Nosso atendimento é <strong>100% humanizado e via WhatsApp</strong>. 
            Toque no botão abaixo para receber o PDF com preços de atacado agora mesmo.
          </p>

          <ul className={`space-y-3 mb-8 text-sm ${isHero ? 'text-gray-700' : 'text-brand-50'}`}>
            <li className="flex items-center gap-2">
              <Download className="w-4 h-4 text-brand-600" />
              <span>Catálogo atualizado em PDF</span>
            </li>
            <li className="flex items-center gap-2">
              <Star className="w-4 h-4 text-brand-600" />
              <span>Tabela de medidas e sugestão de preço</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-600" />
              <span>Atendimento em tempo real</span>
            </li>
          </ul>
        </div>

        <button 
          onClick={handleWhatsAppClick}
          className="group w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] hover:shadow-lg flex items-center justify-center gap-3"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
          <span className="text-lg">Chamar no WhatsApp</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        
        <p className={`mt-4 text-xs text-center ${isHero ? 'text-gray-400' : 'text-white/60'}`}>
          Ao clicar, você será redirecionada para nosso WhatsApp Oficial.
        </p>
      </div>
    </div>
  );
};