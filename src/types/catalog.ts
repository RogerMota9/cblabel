export type CategoryId = 'all' | 'copos-550ml' | 'copos-400ml' | 'transparente' | 'tirantes';

export type CupCapacity = '550 ml' | '400 ml';
export type CupFinish = 'Tradicional' | 'Metalizado' | 'Transparente';
export type LidOption =
  | 'Sem tampa'
  | 'Tampa Tradicional com Canudo'
  | 'Tampa Bolha com Canudo'
  | 'Tampa Bucks';

export type LanyardWidth = '15 mm' | '20 mm';

export interface ColorOption {
  name: string;
  hex: string;
  needsBorder?: boolean;
}

export interface ProductDefinition {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: string;
  sizeLabel: string;
  shortDescription: string;
  minQtyLabel: string;
  baseMinQty: number;
  image: string;
  imageAlt: string;
  kind: 'cup-550' | 'cup-400' | 'cup-transparent' | 'borracha-cristal' | 'tirante';
  fixedFinish?: CupFinish;
  defaultFinish?: CupFinish;
  defaultLid?: LidOption;
  requiresLid?: boolean;
  requiresHook?: boolean;
  defaultLanyardWidth?: LanyardWidth;
  catalogNotes: string[];
}

export interface CartItemConfig {
  capacity?: CupCapacity;
  finish?: CupFinish;
  interiorColor?: string;
  lidOption?: LidOption;
  strawColor?: string;
  bucksLidColor?: string;
  withHook?: boolean;
  borrachaTarget?: 'Copo 400 ml' | 'Copo 550 ml' | '400 ml e 550 ml';
  lanyardWidth?: LanyardWidth;
  withRing?: boolean;
  colorNotes?: string;
}

export interface CartItem {
  uid: string;
  productId: string;
  productName: string;
  image: string;
  category: Exclude<CategoryId, 'all'>;
  quantity: number;
  minQty: number;
  config: CartItemConfig;
}

export interface CustomerCheckoutData {
  fullName: string;
  companyName: string;
  whatsapp: string;
  cityState: string;
  purpose: string;
  eventDate: string;
  artStatus: 'ready' | 'needs-help';
  notes: string;
}
