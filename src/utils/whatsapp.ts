import { WHATSAPP_NUMBER } from '../data/catalog';
import { CartItem, CustomerCheckoutData } from '../types/catalog';

export function formatCartItemLines(item: CartItem): string[] {
  const lines: string[] = [];
  const { config } = item;

  if (config.capacity) {
    lines.push(`Capacidade: ${config.capacity}`);
  }
  if (config.finish) {
    lines.push(`Modelo/Acabamento: ${config.finish}`);
  }
  if (config.interiorColor && config.finish !== 'Transparente') {
    lines.push(`Cor do interior: ${config.interiorColor}`);
  }
  if (config.lidOption && config.lidOption !== 'Sem tampa') {
    lines.push(`Tampa: ${config.lidOption}`);
    if (
      (config.lidOption === 'Tampa Tradicional com Canudo' ||
        config.lidOption === 'Tampa Bolha com Canudo') &&
      config.strawColor
    ) {
      lines.push(`Cor do canudo: ${config.strawColor}`);
    }
    if (config.lidOption === 'Tampa Bucks' && config.bucksLidColor) {
      lines.push(`Cor da tampa Bucks: ${config.bucksLidColor}`);
    }
  }
  if (config.withHook) {
    lines.push(`Adicional: Com gancho para tirante`);
  }
  if (config.borrachaTarget) {
    lines.push(`Modelo: Transparente padrão (${config.borrachaTarget})`);
  }
  if (config.lanyardWidth) {
    lines.push(`Largura: ${config.lanyardWidth}`);
  }
  if (config.withRing) {
    lines.push(`Acabamento: Com argola metálica`);
  }
  if (config.colorNotes?.trim()) {
    lines.push(`Detalhes da arte/cor: ${config.colorNotes.trim()}`);
  }

  return lines;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer: CustomerCheckoutData
): string {
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  const lines: string[] = [
    'Olá! Gostaria de solicitar um orçamento com a CBLABEL.',
    '',
    '*DADOS DO CLIENTE*',
    `Nome: ${customer.fullName.trim()}`,
  ];

  if (customer.companyName.trim()) {
    lines.push(`Empresa: ${customer.companyName.trim()}`);
  }

  lines.push(`WhatsApp: ${customer.whatsapp.trim()}`);
  lines.push(`Cidade: ${customer.cityState.trim()}`);
  lines.push('');
  lines.push('*PRODUTOS SOLICITADOS*');
  lines.push('');

  items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.productName}`);
    const specLines = formatCartItemLines(item);
    specLines.forEach((line) => lines.push(line));
    lines.push(`Quantidade: ${item.quantity.toLocaleString('pt-BR')} unidades`);
    lines.push('');
  });

  lines.push(`*TOTAL: ${totalUnits.toLocaleString('pt-BR')} unidades*`);
  lines.push('');

  if (customer.purpose.trim()) {
    lines.push(`Finalidade: ${customer.purpose.trim()}`);
  }

  if (customer.eventDate.trim()) {
    lines.push(`Data do evento/entrega: ${customer.eventDate.trim()}`);
  }

  lines.push(
    `Arte para personalização: ${
      customer.artStatus === 'ready'
        ? 'Já possuo a arte pronta.'
        : 'Ainda preciso preparar/adaptar a arte.'
    }`
  );

  if (customer.notes.trim()) {
    lines.push('');
    lines.push(`Observações: ${customer.notes.trim()}`);
  }

  lines.push('');
  lines.push('Aguardo o orçamento. Obrigado!');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
