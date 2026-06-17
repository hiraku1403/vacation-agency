// ─────────────────────────────────────────────────────────────
// data/destinos.ts
// Array local simulando os dados dos destinos
// ─────────────────────────────────────────────────────────────

export interface Destino {
  id: string;
  nome: string;
  pais: string;
  continente: string;
  imagem: string;
  imagemHero: string;
  descricao: string;
  descricaoLonga: string;
  destaque: string[];
  melhorEpoca: string;
  idioma: string;
  moeda: string;
}

export const destinos: Destino[] = [
  {
    id: "kyoto",
    nome: "Kyoto",
    pais: "Japão",
    continente: "Ásia",
    imagem: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    imagemHero: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1400&q=85",
    descricao: "Entre templos milenares e jardins de cerejeiras, Kyoto guarda a alma tradicional do Japão.",
    descricaoLonga: "Kyoto foi a capital imperial do Japão por mais de mil anos e é considerada a guardiã da cultura japonesa clássica. Com mais de 1.600 templos budistas e 400 santuários xintoístas, a cidade oferece uma imersão única em arquitetura, cerimônia do chá, artes marciais e a famosa geisha. A temporada das flores de cerejeira (hanami) transforma parques e margens de rio em paisagens cor-de-rosa inesquecíveis.",
    destaque: ["Templo Fushimi Inari", "Floresta de Bambu de Arashiyama", "Distrito de Gion", "Templo Kinkaku-ji"],
    melhorEpoca: "Março a Maio (cerejeiras) / Outubro a Novembro (folhas de outono)",
    idioma: "Japonês",
    moeda: "Iene (¥)",
  },
  {
    id: "santorini",
    nome: "Santorini",
    pais: "Grécia",
    continente: "Europa",
    imagem: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    imagemHero: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1400&q=85",
    descricao: "Casas brancas sobre penhascos vulcânicos e pôr do sol mais famoso do Mediterrâneo.",
    descricaoLonga: "Santorini é uma ilha-caldera formada pela explosão de um vulcão há 3.600 anos. Suas icônicas construções brancas com cúpulas azuis se agarram a penhascos de 300 metros acima do Mar Egeu. Oia oferece o pôr do sol mais fotografado do mundo, enquanto as praias de areia negra e vermelha revelam a origem vulcânica da ilha. Vinhos locais produzidos em solo vulcânico têm caráter único.",
    destaque: ["Vila de Oia", "Praia de Perissa (areia negra)", "Museu Pré-histórico de Thera", "Degustação de vinhos Assyrtiko"],
    melhorEpoca: "Abril a Junho / Setembro a Outubro",
    idioma: "Grego",
    moeda: "Euro (€)",
  },
  {
    id: "marrakech",
    nome: "Marrakech",
    pais: "Marrocos",
    continente: "África",
    imagem: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80",
    imagemHero: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=1400&q=85",
    descricao: "Labirintos de medina, souks perfumados e arquitetura mourisca num festival para os sentidos.",
    descricaoLonga: "Marrakech, a Cidade Vermelha, é uma explosão sensorial no coração do Marrocos. A medina milenar — Patrimônio Mundial pela UNESCO — abriga ruas estreitas onde artesãos trabalham couros, cobre e seda há séculos. A Praça Djemaa el-Fna pulsa com contadores de histórias, músicos e vendedores ao entardecer. Riads escondidos atrás de muros simples revelam jardins e fontes esplendorosos.",
    destaque: ["Praça Djemaa el-Fna", "Jardim Majorelle", "Museu Yves Saint Laurent", "Souks da Medina"],
    melhorEpoca: "Março a Maio / Setembro a Novembro",
    idioma: "Árabe / Francês",
    moeda: "Dirham marroquino (MAD)",
  },
  {
    id: "patagonia",
    nome: "Patagônia",
    pais: "Argentina / Chile",
    continente: "América do Sul",
    imagem: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    imagemHero: "https://images.unsplash.com/photo-1548203634-8f1879e4e2fb?w=1400&q=85",
    descricao: "Glaciares imensos, picos que rasgam nuvens e solidão sublime no fim do mundo.",
    descricaoLonga: "A Patagônia é um dos últimos grandes territórios selvagens do planeta. Dividida entre Argentina e Chile, a região abriga o Campo de Gelo Patagônico, o terceiro maior reservatório de água doce do mundo. O Parque Nacional Torres del Paine é considerado um dos mais belos do mundo, com seus picos graníticos, lagos turquesa e glaciares azuis. El Calafate dá acesso ao imponente Glaciar Perito Moreno.",
    destaque: ["Torres del Paine (Chile)", "Glaciar Perito Moreno (Argentina)", "Monte Fitz Roy", "Ushuaia"],
    melhorEpoca: "Outubro a Março (verão austral)",
    idioma: "Espanhol",
    moeda: "Peso argentino / Peso chileno",
  },
  {
    id: "luang-prabang",
    nome: "Luang Prabang",
    pais: "Laos",
    continente: "Ásia",
    imagem: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80",
    imagemHero: "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=1400&q=85",
    descricao: "Monges ao amanhecer, templos dourados e o Mekong sereno numa cidade fora do tempo.",
    descricaoLonga: "Luang Prabang é talvez o destino mais sereno do Sudeste Asiático. Patrimônio Mundial da UNESCO, a antiga capital real do Laos preserva uma mistura única de arquitetura laosiana colonial francesa, com ruas arborizadas e mais de 30 mosteiros budistas. O ritual de almsgiving — monges de laranja recolhendo oferendas ao amanhecer — é uma das imagens mais contemplativas do mundo.",
    destaque: ["Cachoeira Kuang Si", "Ritual Tak Bat ao amanhecer", "Monte Phousi", "Cruzeiro no Rio Mekong"],
    melhorEpoca: "Novembro a Fevereiro (estação seca)",
    idioma: "Lao",
    moeda: "Kip laosiano (LAK)",
  },
  {
    id: "amalfi",
    nome: "Costa Amalfitana",
    pais: "Itália",
    continente: "Europa",
    imagem: "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?w=800&q=80",
    imagemHero: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1400&q=85",
    descricao: "Vilas coloridas sobre penhascos, limoeiros e o azul perfeito do Mar Tirreno.",
    descricaoLonga: "A Costa Amalfitana é uma faixa de 50 km de litoral no sul da Itália que foi Patrimônio Mundial da UNESCO desde 1997. Vilas como Positano, Ravello e Amalfi se agarram dramaticamente a penhascos sobre o Mar Tirreno. A Strada Statale 163 é considerada uma das estradas panorâmicas mais espetaculares do mundo. Limoncello, mozzarella di bufala e frutos do mar frescos completam a experiência.",
    destaque: ["Positano", "Villa Cimbrone em Ravello", "Catedral de Amalfi", "Ilha de Capri"],
    melhorEpoca: "Abril a Junho / Setembro a Outubro",
    idioma: "Italiano",
    moeda: "Euro (€)",
  },
];

export function getDestinoById(id: string): Destino | undefined {
  return destinos.find((d) => d.id === id);
}
