import { CategoryId, ColorOption, ProductDefinition } from '../types/catalog';

export const WHATSAPP_NUMBER = '558596767601';

export const CATEGORIES: { id: CategoryId; label: string; description: string }[] = [
  {
    id: 'all',
    label: 'Todos os produtos',
    description: 'Linha completa de copos 360° In Mold Label, tampas compatíveis e tirantes.',
  },
  {
    id: 'copos-550ml',
    label: 'Copos de 550 ml',
    description:
      'Modelos tradicionais, metalizados, opção com tampa tradicional e canudo, gancho para tirante e borracha cristal.',
  },
  {
    id: 'copos-400ml',
    label: 'Copos de 400 ml',
    description:
      'Modelos tradicionais, metalizados, opção com tampa bolha e canudo ou tampa Bucks colorida.',
  },
  {
    id: 'transparente',
    label: 'Modelo Transparente',
    description:
      'Copos transparentes com impressão digital 360°, disponíveis nos tamanhos de 400 ml e 550 ml.',
  },
  {
    id: 'tirantes',
    label: 'Tirantes',
    description: 'Tirantes personalizados de 15 mm ou 20 mm com argola metálica.',
  },
];

export const STRAW_COLORS: ColorOption[] = [
  { name: 'Branco', hex: '#FFFFFF', needsBorder: true },
  { name: 'Cinza Escuro', hex: '#4A4A4A' },
  { name: 'Azul Marinho', hex: '#0B1E5B' },
  { name: 'Vermelho', hex: '#E32626' },
  { name: 'Laranja', hex: '#FF7A1A' },
  { name: 'Pink', hex: '#E6207A' },
  { name: 'Rosa BB', hex: '#F4A6B8' },
  { name: 'Azul Claro', hex: '#18A0FB' },
  { name: 'Verde Bandeira', hex: '#008F4C' },
  { name: 'Verde Limão', hex: '#76C043' },
  { name: 'Roxo', hex: '#8533B5' },
];

export const BUCKS_LID_COLORS: ColorOption[] = [
  { name: 'Rosa BB', hex: '#F4A6B8' },
  { name: 'Pink', hex: '#E6207A' },
  { name: 'Amarelo', hex: '#F5C518' },
  { name: 'Vermelho', hex: '#E32626' },
  { name: 'Azul Bic', hex: '#0D3B9E' },
  { name: 'Azul BB', hex: '#5FB3E4' },
  { name: 'Verde Bandeira', hex: '#008F4C' },
  { name: 'Preto', hex: '#18181B' },
  { name: 'Branco', hex: '#FFFFFF', needsBorder: true },
];

export const INTERIOR_COLORS: ColorOption[] = [
  { name: 'Branco (padrão)', hex: '#FFFFFF', needsBorder: true },
  { name: 'Preto', hex: '#18181B' },
  { name: 'Roxo', hex: '#8500A8' },
  { name: 'Laranja', hex: '#FF572D' },
  { name: 'Verde Limão', hex: '#C7E82B' },
  { name: 'Azul', hex: '#0D3B9E' },
  { name: 'Vermelho', hex: '#E32626' },
  { name: 'Rosa', hex: '#E6207A' },
  { name: 'Outra cor (informar nas observações)', hex: '#D4D4D8', needsBorder: true },
];

export const PRODUCTS: ProductDefinition[] = [
  // COPOS DE 550 ML
  {
    id: 'copo-550-tradicional',
    category: 'copos-550ml',
    name: 'Copo Tradicional 550 ml',
    sizeLabel: '550 ml',
    shortDescription:
      'Copo personalizado com impressão digital 360° In Mold Label e interior branco padrão.',
    minQtyLabel: 'Mínimo: 30 unidades',
    baseMinQty: 30,
    image: '/assets/products/copo-550-tradicional.jpg',
    imageAlt: 'Copos personalizados tradicionais de 550 ml CBLABEL',
    kind: 'cup-550',
    defaultFinish: 'Tradicional',
    defaultLid: 'Sem tampa',
    catalogNotes: [
      'Interior branco como padrão; alteração de cor somente a partir de 1.000 unidades.',
      'Opção de tampa tradicional com canudo (vendida somente junto com o copo de 550 ml).',
      'Gancho para tirante disponível apenas no copo de 550 ml a partir de 500 unidades.',
    ],
  },
  {
    id: 'copo-550-tampa-canudo',
    category: 'copos-550ml',
    name: 'Copo 550 ml com Tampa Tradicional e Canudo',
    sizeLabel: '550 ml',
    shortDescription:
      'Acompanha tampa transparente padrão e canudo na cor escolhida. Vendida somente junto com o copo.',
    minQtyLabel: 'Mínimo: 30 unidades',
    baseMinQty: 30,
    image: '/assets/products/copo-550-tampa-canudo.jpg',
    imageAlt: 'Copos 550 ml com tampa tradicional transparente e canudo colorido',
    kind: 'cup-550',
    defaultFinish: 'Tradicional',
    defaultLid: 'Tampa Tradicional com Canudo',
    requiresLid: true,
    catalogNotes: [
      'Tampa: modelo transparente padrão.',
      'Tampa tradicional com canudo vendida apenas juntamente com o copo de 550 ml.',
      'Interior branco como padrão; alteração de cor somente a partir de 1.000 unidades.',
    ],
  },
  {
    id: 'copo-550-metalizado',
    category: 'copos-550ml',
    name: 'Copo 550 ml Metalizado',
    sizeLabel: '550 ml',
    shortDescription:
      'Acabamento metalizado de alto destaque, evidenciado principalmente no branco e em cores claras.',
    minQtyLabel: 'Mínimo: 100 unidades',
    baseMinQty: 100,
    image: '/assets/products/copo-550-metalizado.jpg',
    imageAlt: 'Copos 550 ml no modelo metalizado CBLABEL',
    kind: 'cup-550',
    fixedFinish: 'Metalizado',
    defaultFinish: 'Metalizado',
    defaultLid: 'Sem tampa',
    catalogNotes: [
      'Pedido mínimo de 100 unidades para o modelo metalizado.',
      'O aspecto metalizado se evidencia mais no branco e em cores claras.',
      'Atenção: artes com paleta totalmente de cores claras perdem destaque.',
    ],
  },
  {
    id: 'copo-550-gancho',
    category: 'copos-550ml',
    name: 'Copo 550 ml com Gancho para Tirante',
    sizeLabel: '550 ml',
    shortDescription:
      'Borda com gancho integrado para prender tirante com argola. Exclusivo para o modelo de 550 ml.',
    minQtyLabel: 'Mínimo: 500 unidades',
    baseMinQty: 500,
    image: '/assets/products/copo-550-gancho.jpg',
    imageAlt: 'Detalhe do gancho na borda do copo 550 ml para tirante',
    kind: 'cup-550',
    defaultFinish: 'Tradicional',
    defaultLid: 'Sem tampa',
    requiresHook: true,
    catalogNotes: [
      'Gancho para tirante disponível apenas para o copo de 550 ml a partir de 500 unidades.',
      'Interior branco como padrão; alteração de cor somente a partir de 1.000 unidades.',
    ],
  },
  {
    id: 'borracha-cristal',
    category: 'copos-550ml',
    name: 'Borracha Cristal',
    sizeLabel: 'Para 400 ml e 550 ml',
    shortDescription:
      'Anel em modelo transparente padrão para fixação de tirante em copos de 400 ml e 550 ml.',
    minQtyLabel: 'Mínimo: 30 unidades',
    baseMinQty: 30,
    image: '/assets/products/borracha-cristal.jpg',
    imageAlt: 'Borracha cristal transparente padrão para copos de 400 ml e 550 ml',
    kind: 'borracha-cristal',
    catalogNotes: [
      'Modelo transparente padrão.',
      'Indicado para os copos de 400 ml e 550 ml.',
    ],
  },

  // COPOS DE 400 ML
  {
    id: 'copo-400-tradicional',
    category: 'copos-400ml',
    name: 'Copo Tradicional 400 ml',
    sizeLabel: '400 ml',
    shortDescription:
      'Copo compacto de 400 ml com impressão digital 360° e interior branco padrão.',
    minQtyLabel: 'Mínimo: 30 unidades',
    baseMinQty: 30,
    image: '/assets/products/copo-400-tradicional.jpg',
    imageAlt: 'Copos personalizados tradicionais de 400 ml CBLABEL',
    kind: 'cup-400',
    defaultFinish: 'Tradicional',
    defaultLid: 'Sem tampa',
    catalogNotes: [
      'Interior branco como padrão; alteração de cor somente a partir de 1.000 unidades.',
      'Compatível com Tampa Bolha com Canudo ou Tampa Bucks (vendidas somente com o copo).',
    ],
  },
  {
    id: 'copo-400-tampa-bolha',
    category: 'copos-400ml',
    name: 'Copo 400 ml com Tampa Bolha e Canudo',
    sizeLabel: '400 ml',
    shortDescription:
      'Copo 400 ml com tampa bolha transparente padrão e canudo colorido à escolha.',
    minQtyLabel: 'Mínimo: 30 unidades',
    baseMinQty: 30,
    image: '/assets/products/copo-400-tampa-bolha.jpg',
    imageAlt: 'Copos 400 ml com tampa bolha transparente e canudo',
    kind: 'cup-400',
    defaultFinish: 'Tradicional',
    defaultLid: 'Tampa Bolha com Canudo',
    requiresLid: true,
    catalogNotes: [
      'Tampa bolha: modelo transparente padrão.',
      'Tampa bolha com canudo vendida somente junto com o copo de 400 ml.',
    ],
  },
  {
    id: 'copo-400-tampa-bucks',
    category: 'copos-400ml',
    name: 'Copo 400 ml com Tampa Bucks',
    sizeLabel: '400 ml',
    shortDescription:
      'Copo 400 ml acompanhado da tampa modelo Bucks com 9 opções de cores disponíveis.',
    minQtyLabel: 'Mínimo: 30 unidades',
    baseMinQty: 30,
    image: '/assets/products/copo-400-tampa-bucks.jpg',
    imageAlt: 'Copo 400 ml personalizado com tampa Bucks azul',
    kind: 'cup-400',
    defaultFinish: 'Tradicional',
    defaultLid: 'Tampa Bucks',
    requiresLid: true,
    catalogNotes: [
      'Tampa Bucks vendida somente junto com o copo de 400 ml.',
      'Cores disponíveis: Rosa BB, Pink, Amarelo, Vermelho, Azul Bic, Azul BB, Verde Bandeira, Preto e Branco.',
    ],
  },
  {
    id: 'copo-400-metalizado',
    category: 'copos-400ml',
    name: 'Copo 400 ml Metalizado',
    sizeLabel: '400 ml',
    shortDescription:
      'Copo 400 ml com efeito metalizado brilhante que valoriza artes com cores claras e branco.',
    minQtyLabel: 'Mínimo: 100 unidades',
    baseMinQty: 100,
    image: '/assets/products/copo-400-metalizado.jpg',
    imageAlt: 'Copos 400 ml no modelo metalizado CBLABEL',
    kind: 'cup-400',
    fixedFinish: 'Metalizado',
    defaultFinish: 'Metalizado',
    defaultLid: 'Sem tampa',
    catalogNotes: [
      'Pedido mínimo de 100 unidades para o modelo metalizado.',
      'O aspecto metalizado se evidencia mais no branco e em cores claras.',
    ],
  },

  // MODELO TRANSPARENTE
  {
    id: 'copo-transparente',
    category: 'transparente',
    name: 'Copo Modelo Transparente',
    sizeLabel: '400 ml ou 550 ml',
    shortDescription:
      'Transparência nítida com impressão digital 360° em cores vivas. Escolha entre 400 ml e 550 ml.',
    minQtyLabel: 'Mínimo: 200 unidades',
    baseMinQty: 200,
    image: '/assets/products/copo-transparente.jpg',
    imageAlt: 'Copos modelo transparente CBLABEL nos tamanhos 400 ml e 550 ml',
    kind: 'cup-transparent',
    fixedFinish: 'Transparente',
    defaultFinish: 'Transparente',
    defaultLid: 'Sem tampa',
    catalogNotes: [
      'Disponível nos tamanhos de 400 ml e 550 ml.',
      'Pedido mínimo a partir de 200 unidades.',
    ],
  },

  // TIRANTES
  {
    id: 'tirante-15mm',
    category: 'tirantes',
    name: 'Tirante 15 mm com Argola',
    sizeLabel: 'Largura 15 mm',
    shortDescription:
      'Tirante personalizado de 15 mm com argola metálica, ideal para eventos, festas e ações promocionais.',
    minQtyLabel: 'Mínimo: 50 unidades',
    baseMinQty: 50,
    image: '/assets/products/tirantes.jpg',
    imageAlt: 'Tirantes personalizados CBLABEL com argola metálica',
    kind: 'tirante',
    defaultLanyardWidth: '15 mm',
    catalogNotes: [
      'Pedido mínimo a partir de 50 unidades.',
      'Acompanha argola metálica.',
    ],
  },
  {
    id: 'tirante-20mm',
    category: 'tirantes',
    name: 'Tirante 20 mm com Argola',
    sizeLabel: 'Largura 20 mm',
    shortDescription:
      'Tirante mais largo (20 mm) com argola metálica para máxima visibilidade da sua marca no copo.',
    minQtyLabel: 'Mínimo: 50 unidades',
    baseMinQty: 50,
    image: '/assets/products/copo-com-tirante.jpg',
    imageAlt: 'Copos 550 ml com tirante personalizado de 20 mm com argola',
    kind: 'tirante',
    defaultLanyardWidth: '20 mm',
    catalogNotes: [
      'Pedido mínimo a partir de 50 unidades.',
      'Acompanha argola metálica.',
    ],
  },
];

export function getMinQtyForConfig(
  product: ProductDefinition,
  finish?: string,
  withHook?: boolean
): number {
  let min = product.baseMinQty;
  if (finish === 'Metalizado') {
    min = Math.max(min, 100);
  }
  if (finish === 'Transparente') {
    min = Math.max(min, 200);
  }
  if (withHook) {
    min = Math.max(min, 500);
  }
  return min;
}
