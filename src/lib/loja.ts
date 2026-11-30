export const WHATSAPP = "https://wa.me/message/WSIKJNLKGFWGI1";
/** Número por trás do link curto acima, (41) 9930-6363. O WhatsApp guarda sem o 9 da frente. */
export const WHATSAPP_NUMERO = "554199306363";
export const whatsappCom = (texto: string) => `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
export const PIXEL_ID = "1675216830800511";
export const INSTAGRAM = "https://www.instagram.com/portanovacell/";
export const ENDERECO = "Av. Brasília, 6759 - Sl 2 - Novo Mundo, Curitiba - PR, 81020-010";
/** Av. Brasília, 6759 (Centro Comercial Avenida Brasília), pelo OpenStreetMap. [lng, lat] */
export const LOJA_COORD: [number, number] = [-49.2775089, -25.4949243];
export const COMO_CHEGAR = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ENDERECO)}`;

export const HORARIOS = [
  { dia: "Segunda a sexta", hora: "09:00–18:30" },
  { dia: "Sábado", hora: "09:00–13:00" },
  { dia: "Domingo", hora: "Fechado" },
];

export const OFERTAS = [
  { titulo: "iPhones", texto: "Consulte os modelos e ofertas disponíveis.", img: "/img/portanova-apple.webp" },
  { titulo: "Celulares Android", texto: "O aparelho ideal para o seu dia a dia.", img: "/img/portanova-samsung.webp" },
  { titulo: "Fones de ouvido", texto: "Seu som favorito, sempre com você.", img: "/img/portanova-fones.webp" },
  { titulo: "Capinhas de celular", texto: "Proteção e estilo para o seu aparelho.", img: "/img/portanova-capinhas.webp" },
];

export const AVALIACOES = [
  { nome: "José Pedro Maceno", texto: "Assistência rápida e atendimento nota 10" },
  { nome: "Solange Danianski Chiodi", texto: "Atendimento excelente, serviço rápido e de qualidade" },
  { nome: "Angelo Doneda", texto: "Excelência no atendimento, técnico gabaritado, ótimo atendimento com simpatia e profissionalismo... Recomendo muito" },
  { nome: "Rodrigo Lux", texto: "Loja sem precedentes, 100% honesto de procedência e palavra só gratidão hoje pego meu 15 pro Max neles e logo volto buscar o 17 🙏🏻✅" },
  { nome: "Alexandre Carvalho de souza", texto: "Atendimento top de mais recomendo super indico" },
  { nome: "Isaias Oliveira", texto: "Atendimento excelente, produtos bons, recomendo 100%" },
  { nome: "Andrea Marinasco", texto: "Produto de qualidade e preço ótimo, atendimento com muita educação, recomendo 100%." },
  { nome: "Isa Palhano", texto: "Atendimento impecável, super atencioso, recomendo demais os serviços" },
  { nome: "Charlotte de Oliveira Miranda", texto: "Ótima loja!! atendimento super atencioso, tudo certo na hora da compra e produtos de ótima qualidade!" },
];
