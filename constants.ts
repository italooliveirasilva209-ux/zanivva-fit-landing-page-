import { PricingPackage, FAQItem, Testimonial } from './types';

export const WHATSAPP_NUMBER = "5538984224033";

export const PACKAGES: PricingPackage[] = [
  { id: 1, items: 1, price: 99.90, originalPrice: 199.90 },
  { id: 2, items: 2, price: 149.90, originalPrice: 289.90 },
  { id: 3, items: 3, price: 199.90, originalPrice: 399.90 },
  { id: 4, items: 4, price: 259.90, originalPrice: 499.90, bestValue: true },
];

export const FAQS: FAQItem[] = [
  {
    question: "Funciona sem treinar?",
    answer: "Sim! A tecnologia de retenção de calor estimula a transpiração e a queima calórica mesmo em atividades do dia a dia ou em repouso."
  },
  {
    question: "Posso abrir o pacote antes de pagar?",
    answer: "O pagamento é realizado no ato da entrega. Você confere que o produto chegou e realiza o pagamento para o entregador."
  },
  {
    question: "Quanto tempo para ver resultado?",
    answer: "A maioria dos clientes relata redução de medidas e inchaço logo na primeira semana de uso contínuo."
  },
  {
    question: "Fazem troca?",
    answer: "Sim, garantimos a troca em caso de defeitos de fabricação ou tamanho incorreto, conforme nossa política de trocas."
  },
  {
    question: "Avisam quando o pedido estiver chegando?",
    answer: "Sim! Você receberá atualizações sobre o status da entrega via WhatsApp."
  },
  {
    question: "É confortável?",
    answer: "Extremamente. O tecido é flexível, respirável nas áreas certas e se ajusta ao corpo sem limitar seus movimentos."
  },
  {
    question: "Posso usar roupas por cima?",
    answer: "Com certeza. A Regata Sauna X5 é discreta e não marca, podendo ser usada por baixo de camisas sociais, camisetas ou uniformes."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Carlos Mendes",
    rating: 5,
    text: "Incrível! Perdi 4kg em duas semanas usando no trabalho. A transpiração é real.",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    id: 2,
    name: "Juliana Costa",
    rating: 5,
    text: "O tecido é muito confortável, não incomoda nada. Já comprei mais duas para garantir a semana toda.",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    id: 3,
    name: "Ricardo Alves",
    rating: 4.5,
    text: "Entrega super rápida. Chegou no dia seguinte. Produto cumpre o que promete.",
    image: "https://picsum.photos/100/100?random=3"
  }
];

// SUBSTITUA OS LINKS ABAIXO PELOS ARQUIVOS DAS SUAS IMAGENS REAIS
// Se você colocar as imagens na pasta 'public', use o caminho: "/nome-do-arquivo.jpg"
export const BEFORE_AFTER_IMAGES = [
  "https://zannivafit.shop/wp-content/uploads/2025/12/Conversa.PNG-scaled.jpg", // Foto 1: Mulher de perfil, top bege
  "https://zannivafit.shop/wp-content/uploads/2025/12/Antes-x-Depois-3.png", // Foto 2: Mulher de costas, calça azul
  "https://zannivafit.shop/wp-content/uploads/2025/12/Antes-x-Depois.jpg", // Foto 3: Homem frente, tatuagem, short vermelho
  "https://zannivafit.shop/wp-content/uploads/2025/12/Antes-x-Depois-1.png)", // Foto 4: Mulher perfil, legging preta
  "https://zannivafit.shop/wp-content/uploads/2025/12/Antes-x-Depois-2.png", // Foto 5: Homem frente, ProShaper
  "https://zannivafit.shop/wp-content/uploads/2025/12/depoimento.jpg", // Foto 6: Print do WhatsApp (Renato)
];