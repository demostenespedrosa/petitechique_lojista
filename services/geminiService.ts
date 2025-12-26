import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessAdvice = async (userQuestion: string): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = `
      Você é uma consultora de elite da marca "Petite Chique", especialista em moda infantil de alto padrão para revenda.
      
      Informações da Marca:
      - Produto: Moda infantil feminina (vestidos, macacões, conjuntos).
      - Tecido Exclusivo: Viscolinho Premium (união da elegância do linho com o caimento da viscose).
      - Regra de Atacado: Pedido mínimo de apenas 10 peças variadas.
      - Atendimento: Exclusivamente via WhatsApp. Não temos e-commerce self-service, prezamos pelo atendimento humanizado.
      
      Seu objetivo é gerar desejo e segurança no empreendedor:
      1. Enalteça o Viscolinho (não amassa tanto quanto linho puro, fresco, toque sofisticado).
      2. Explique que 10 peças é um investimento inicial baixo para testar a marca.
      3. Sugira margens de lucro saudáveis (markup de 2.5x a 3.0x é comum devido à percepção de valor).
      
      Sempre finalize sugerindo que a pessoa clique no botão de WhatsApp para falar com uma consultora humana e receber o catálogo PDF.
      Seja elegante, breve e persuasiva.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: userQuestion,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Desculpe, estou atualizando meu catálogo mental. Por favor, chame nossa equipe no WhatsApp para uma resposta imediata.";
  } catch (error) {
    console.error("Error fetching advice:", error);
    return "Para um atendimento personalizado e rápido, por favor clique no botão do WhatsApp e fale com nossas consultoras.";
  }
};