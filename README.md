<div align="center">
  <img src="public/assets/logo.png" alt="Petite Chique Logo" width="120" style="border-radius: 50%;" />
  <h1>Petite Chique Atacado</h1>
  <p><strong>Landing Page para Atacado de Moda Infantil Premium</strong></p>
</div>

---

## 📖 Sobre o Projeto

**Petite Chique Atacado** é uma landing page comercial desenvolvida para converter visitantes em leads qualificados através do WhatsApp. Focada em moda infantil feminina de alto padrão em **Viscolinho Premium** (tecido que combina viscose e linho), a página oferece uma experiência elegante e persuasiva para revendedoras.

### 🎯 Objetivos do Negócio

- **Produto**: Vestidos, macacões e conjuntos infantis em Viscolinho Premium
- **Modelo**: B2B - Atacado para revendedoras
- **Pedido Mínimo**: 10 peças variadas
- **Conversão**: 100% via WhatsApp (+55 81 98494-8197)

---

## 🚀 Tecnologias

- **React 19** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Estilização via CDN
- **Lucide React** - Ícones modernos
- **Google Gemini AI** - Consultora virtual (opcional)

---

## 📦 Instalação e Execução

### Pré-requisitos

- Node.js (versão 16 ou superior)

### Instalação

```bash
# Instalar dependências
npm install
```

### Configuração

1. Crie um arquivo `.env.local` na raiz do projeto
2. Adicione sua chave da API do Gemini:

```env
GEMINI_API_KEY=sua_chave_aqui
```

### Executar em Desenvolvimento

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:3000`

### Build para Produção

```bash
npm run build
npm run preview
```

---

## 📁 Estrutura do Projeto

```
petite-chique-atacado/
├── public/
│   └── assets/
│       ├── logo.png                    # Logo da marca
│       ├── vestido_barbie_estampado.png
│       ├── vestido_barbie_liso.png
│       ├── macacao_charlotte.png
│       └── conjunto_helena.png
├── components/
│   ├── LeadForm.tsx                   # CTA para WhatsApp
│   ├── ProductGallery.tsx             # Galeria de produtos
│   └── AIAssistant.tsx                # Chat bot (não ativado)
├── services/
│   └── geminiService.ts               # Integração Gemini AI
├── App.tsx                            # Componente principal
├── index.tsx                          # Entry point
├── index.html                         # HTML base
└── package.json
```

---

## 🎨 Componentes Principais

### 1. **App.tsx**
Landing page completa com:
- Navbar centralizada com logo
- Hero section com proposta de valor
- Seção de diferenciais (3 cards)
- Galeria de produtos reais
- Depoimentos de clientes
- FAQ com acordeão
- Footer com CTA final

### 2. **LeadForm.tsx**
Botão estratégico de WhatsApp disfarçado de formulário. Disponível em duas variantes: `hero` e `footer`.

### 3. **ProductGallery.tsx**
Grid responsivo 3:4 com 4 produtos reais:
- Vestido Barbie Estampado
- Vestido Barbie Liso
- Macacão Charlotte
- Conjunto Helena

### 4. **AIAssistant.tsx** *(opcional)*
Chat bot flutuante com IA para responder dúvidas sobre revenda. Não está ativado por padrão.

---

## 🎯 Estratégia de Conversão

A landing page **não coleta dados** via formulário tradicional. A estratégia é:

1. **Gerar Desejo** - Copy persuasivo e imagens reais
2. **Mostrar Prova Social** - Depoimentos autênticos
3. **Reduzir Fricção** - Pedido mínimo baixo (10 peças)
4. **Direcionar para WhatsApp** - Conversação humana e personalizada

---

## 🎨 Design System

### Paleta de Cores

```css
Brand 50:  #fdf4f4  /* Fundo suave */
Brand 100: #fce7e7  /* Bordas delicadas */
Brand 500: #e17a7a  /* Terracota/Rose */
Brand 600: #cd5c5c  /* Indian Red */
Brand 900: #8b3a3a  /* Escuro elegante */
Gold:      #c5a059  /* Detalhes premium */
WhatsApp:  #25D366  /* Botões de ação */
```

### Tipografia

- **Serif**: Playfair Display - Títulos elegantes
- **Sans**: Inter - Corpo de texto

---

## 📱 WhatsApp

Todos os botões redirecionam para:
**+55 81 98494-8197**

Mensagem padrão:
> "Olá! Vim pelo site da Petite Chique e gostaria de ver o catálogo de atacado."

---

## 🔧 Customização

### Alterar Produtos

Edite `components/ProductGallery.tsx`:

```tsx
const products = [
  {
    id: 1,
    category: "Vestidos",
    image: "/assets/seu_produto.png",
    title: "Nome do Produto",
    desc: "Descrição curta"
  },
  // ...
];
```

### Alterar Número do WhatsApp

Use busca global por `5581984948197` e substitua pelo novo número.

### Adicionar AI Assistant

Em `App.tsx`, importe e adicione:

```tsx
import { AIAssistant } from './components/AIAssistant';

// No return do componente, antes do </div> final:
<AIAssistant />
```

---

## 📄 Licença

Este projeto é de uso comercial exclusivo da **Petite Chique Atacado**.

---

## 📞 Contato

**Petite Chique Atacado**  
WhatsApp: +55 81 98494-8197  
Moda Infantil Premium em Viscolinho

---

<div align="center">
  <p>Desenvolvido com 💛 para empreendedoras de sucesso</p>
</div>
