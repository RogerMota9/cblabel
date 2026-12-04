import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Edit3,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { CartItem, CustomerCheckoutData } from '../types/catalog';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatCartItemLines,
  formatPhoneBR,
} from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  customer: CustomerCheckoutData;
  onClose: () => void;
  onUpdateQuantity: (uid: string, quantity: number) => void;
  onEditItem: (item: CartItem) => void;
  onRemoveItem: (uid: string) => void;
  onClearCart: () => void;
  onUpdateCustomer: (data: CustomerCheckoutData) => void;
}

const PURPOSE_SUGGESTIONS = [
  'Evento corporativo',
  'Festa / Aniversário',
  'Casamento / 15 anos',
  'Brinde promocional',
  'Uso na empresa',
];

export function CartDrawer({
  isOpen,
  items,
  customer,
  onClose,
  onUpdateQuantity,
  onEditItem,
  onRemoveItem,
  onClearCart,
  onUpdateCustomer,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'sent'>('cart');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const generatedMessage = useMemo(
    () => buildWhatsAppOrderMessage(items, customer),
    [items, customer]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(generatedMessage),
    [generatedMessage]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [items.length, step]);

  if (!isOpen) return null;

  const validateCheckout = (): boolean => {
    const errors: Record<string, string> = {};
    if (!customer.fullName.trim()) {
      errors.fullName = 'Informe seu nome completo.';
    }
    const phoneDigits = customer.whatsapp.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      errors.whatsapp = 'Informe um WhatsApp válido com DDD.';
    }
    if (!customer.cityState.trim()) {
      errors.cityState = 'Informe sua cidade e estado.';
    }
    if (!customer.purpose.trim()) {
      errors.purpose = 'Informe a finalidade dos copos.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateCheckout()) return;

    // Trigger external WhatsApp link via anchor element (avoids window.open)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setStep('sent');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleClose = () => {
    if (step === 'sent') {
      setStep('cart');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <aside
        className="w-full sm:max-w-lg h-full flex flex-col bg-white dark:bg-[#1A1423] border-l border-[#E8E4EE] dark:border-[#2D233B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E8E4EE] dark:border-[#2D233B] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Voltar ao carrinho"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl hover:bg-[#F8F7FA] dark:hover:bg-[#251C32] cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="min-w-0">
              <h2
                id="cart-drawer-title"
                className="font-display text-lg font-bold text-[#181320] dark:text-[#F6F4FA] truncate"
              >
                {step === 'cart' && 'Seu pedido de orçamento'}
                {step === 'checkout' && 'Finalizar pedido de orçamento'}
                {step === 'sent' && 'Pedido pronto para envio'}
              </h2>
              <p className="text-xs text-[#5A5266] dark:text-[#B3A8C4] tabular-nums">
                {items.length} {items.length === 1 ? 'item' : 'itens'} ·{' '}
                {totalUnits.toLocaleString('pt-BR')} unidades
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar carrinho"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#5A5266] dark:text-[#B3A8C4] hover:bg-[#F8F7FA] dark:hover:bg-[#251C32] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="py-12 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#F8F7FA] dark:bg-[#15101C] border border-[#E8E4EE] dark:border-[#2D233B] flex items-center justify-center text-[#8500A8] dark:text-[#C7E82B]">
                    <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#181320] dark:text-[#F6F4FA] mb-1.5">
                    Nenhum produto adicionado ainda
                  </h3>
                  <p className="text-sm text-[#5A5266] dark:text-[#B3A8C4] max-w-xs mx-auto mb-6">
                    Escolha os modelos de copos ou tirantes no catálogo e informe as quantidades
                    para montar seu orçamento.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#8500A8] hover:bg-[#6E008C] text-white font-semibold text-sm cursor-pointer"
                  >
                    Explorar catálogo
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const specLines = formatCartItemLines(item);
                    return (
                      <div
                        key={item.uid}
                        className="rounded-2xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] p-4"
                      >
                        <div className="flex gap-3.5">
                          <img
                            src={item.image}
                            alt={item.productName}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-xl object-contain bg-white border border-[#E8E4EE] p-1 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-display text-sm sm:text-base font-bold text-[#181320] dark:text-[#F6F4FA] leading-snug">
                              {item.productName}
                            </h3>
                            <ul className="mt-1.5 space-y-0.5 text-xs text-[#4B4457] dark:text-[#C7BFD4]">
                              {specLines.map((line) => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-3.5 pt-3 border-t border-[#E8E4EE] dark:border-[#2D233B] flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  item.uid,
                                  Math.max(item.minQty, item.quantity - 10)
                                )
                              }
                              disabled={item.quantity <= item.minQty}
                              aria-label={`Diminuir quantidade de ${item.productName}`}
                              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-[#D8D1E2] dark:border-[#342945] bg-white dark:bg-[#1A1423] disabled:opacity-40 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>

                            <input
                              type="number"
                              min={item.minQty}
                              value={item.quantity}
                              aria-label={`Quantidade de ${item.productName}`}
                              onChange={(e) => {
                                const val = Number.parseInt(e.target.value, 10);
                                if (Number.isFinite(val)) {
                                  onUpdateQuantity(item.uid, Math.max(item.minQty, val));
                                }
                              }}
                              className="w-20 min-h-[38px] px-2 rounded-lg border border-[#D8D1E2] dark:border-[#342945] bg-white dark:bg-[#1A1423] text-center text-sm font-bold tabular-nums"
                            />

                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.uid, item.quantity + 10)}
                              aria-label={`Aumentar quantidade de ${item.productName}`}
                              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-[#D8D1E2] dark:border-[#342945] bg-white dark:bg-[#1A1423] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onEditItem(item)}
                              className="min-h-[38px] px-2.5 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-[#8500A8] dark:text-[#C7E82B] hover:bg-[#8500A8]/10 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Editar</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.uid)}
                              className="min-h-[38px] px-2.5 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5] hover:bg-[#DC2626]/10 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Remover</span>
                            </button>
                          </div>
                        </div>

                        <p className="mt-1.5 text-[11px] text-[#5A5266] dark:text-[#B3A8C4] tabular-nums">
                          Quantidade mínima deste item: {item.minQty.toLocaleString('pt-BR')} unid.
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-6">
              {/* Customer info */}
              <div className="space-y-4">
                <h3 className="font-display text-sm font-bold text-[#8500A8] dark:text-[#C7E82B]">
                  Dados do cliente
                </h3>

                <div>
                  <label
                    htmlFor="cust-name"
                    className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-1"
                  >
                    Nome completo *
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    value={customer.fullName}
                    onChange={(e) => {
                      onUpdateCustomer({ ...customer, fullName: e.target.value });
                      if (formErrors.fullName) setFormErrors({ ...formErrors, fullName: '' });
                    }}
                    placeholder="Seu nome completo"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#110D16] text-sm"
                  />
                  {formErrors.fullName && (
                    <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cust-company"
                    className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-1"
                  >
                    Nome da empresa (opcional)
                  </label>
                  <input
                    id="cust-company"
                    type="text"
                    value={customer.companyName}
                    onChange={(e) =>
                      onUpdateCustomer({ ...customer, companyName: e.target.value })
                    }
                    placeholder="Nome da empresa ou organização"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#110D16] text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="cust-whatsapp"
                      className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-1"
                    >
                      WhatsApp para contato *
                    </label>
                    <input
                      id="cust-whatsapp"
                      type="tel"
                      inputMode="tel"
                      value={customer.whatsapp}
                      onChange={(e) => {
                        onUpdateCustomer({
                          ...customer,
                          whatsapp: formatPhoneBR(e.target.value),
                        });
                        if (formErrors.whatsapp) setFormErrors({ ...formErrors, whatsapp: '' });
                      }}
                      placeholder="(85) 99999-9999"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#110D16] text-sm tabular-nums"
                    />
                    {formErrors.whatsapp && (
                      <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {formErrors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cust-city"
                      className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-1"
                    >
                      Cidade / Estado *
                    </label>
                    <input
                      id="cust-city"
                      type="text"
                      value={customer.cityState}
                      onChange={(e) => {
                        onUpdateCustomer({ ...customer, cityState: e.target.value });
                        if (formErrors.cityState) setFormErrors({ ...formErrors, cityState: '' });
                      }}
                      placeholder="Ex.: Fortaleza - CE"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#110D16] text-sm"
                    />
                    {formErrors.cityState && (
                      <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {formErrors.cityState}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Order info */}
              <div className="space-y-4 pt-4 border-t border-[#E8E4EE] dark:border-[#2D233B]">
                <h3 className="font-display text-sm font-bold text-[#8500A8] dark:text-[#C7E82B]">
                  Informações do pedido
                </h3>

                <div>
                  <label
                    htmlFor="order-purpose"
                    className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-1.5"
                  >
                    Finalidade dos copos *
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {PURPOSE_SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          onUpdateCustomer({ ...customer, purpose: s });
                          if (formErrors.purpose) setFormErrors({ ...formErrors, purpose: '' });
                        }}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                          customer.purpose === s
                            ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8]/10 dark:bg-[#C7E82B]/15 text-[#8500A8] dark:text-[#C7E82B]'
                            : 'border-[#E8E4EE] dark:border-[#2D233B] text-[#5A5266] dark:text-[#B3A8C4]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <input
                    id="order-purpose"
                    type="text"
                    value={customer.purpose}
                    onChange={(e) => {
                      onUpdateCustomer({ ...customer, purpose: e.target.value });
                      if (formErrors.purpose) setFormErrors({ ...formErrors, purpose: '' });
                    }}
                    placeholder="Ex.: Evento corporativo, festa, brinde..."
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#110D16] text-sm"
                  />
                  {formErrors.purpose && (
                    <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.purpose}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="order-date"
                    className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-1"
                  >
                    Data do evento ou necessidade de entrega (opcional)
                  </label>
                  <input
                    id="order-date"
                    type="text"
                    value={customer.eventDate}
                    onChange={(e) =>
                      onUpdateCustomer({ ...customer, eventDate: e.target.value })
                    }
                    placeholder="Ex.: 20/02/2027 ou prazo desejado"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#110D16] text-sm"
                  />
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-2">
                    Arte para personalização
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateCustomer({ ...customer, artStatus: 'ready' })
                      }
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-left text-xs font-semibold cursor-pointer flex items-center justify-between gap-2 ${
                        customer.artStatus === 'ready'
                          ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8]/10 dark:bg-[#C7E82B]/15 text-[#181320] dark:text-[#F6F4FA]'
                          : 'border-[#E8E4EE] dark:border-[#2D233B] text-[#5A5266] dark:text-[#B3A8C4]'
                      }`}
                    >
                      <span>Já tenho a arte pronta</span>
                      {customer.artStatus === 'ready' && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateCustomer({ ...customer, artStatus: 'needs-help' })
                      }
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-left text-xs font-semibold cursor-pointer flex items-center justify-between gap-2 ${
                        customer.artStatus === 'needs-help'
                          ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8]/10 dark:bg-[#C7E82B]/15 text-[#181320] dark:text-[#F6F4FA]'
                          : 'border-[#E8E4EE] dark:border-[#2D233B] text-[#5A5266] dark:text-[#B3A8C4]'
                      }`}
                    >
                      <span>Ainda preciso preparar a arte</span>
                      {customer.artStatus === 'needs-help' && (
                        <Check className="w-4 h-4 shrink-0" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-1"
                  >
                    Observações adicionais e detalhes da arte (opcional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    value={customer.notes}
                    onChange={(e) =>
                      onUpdateCustomer({ ...customer, notes: e.target.value })
                    }
                    placeholder="Informe detalhes de personalização, prazo, dúvidas sobre valores ou entrega..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#110D16] text-sm"
                  />
                </div>
              </div>

              {/* Final summary */}
              <div className="rounded-2xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold text-[#181320] dark:text-[#F6F4FA]">
                    Resumo dos produtos
                  </h4>
                  <span className="text-xs font-bold text-[#8500A8] dark:text-[#C7E82B] tabular-nums">
                    Total: {totalUnits.toLocaleString('pt-BR')} unid.
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-[#4B4457] dark:text-[#C7BFD4]">
                  {items.map((item, idx) => (
                    <li
                      key={item.uid}
                      className="pt-2 border-t border-[#E8E4EE] dark:border-[#2D233B] first:border-t-0 first:pt-0"
                    >
                      <div className="font-semibold text-[#181320] dark:text-[#F6F4FA]">
                        {idx + 1}. {item.productName} —{' '}
                        <span className="tabular-nums">
                          {item.quantity.toLocaleString('pt-BR')} unid.
                        </span>
                      </div>
                      <div className="text-[#5A5266] dark:text-[#B3A8C4]">
                        {formatCartItemLines(item).join(' · ')}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </form>
          )}

          {step === 'sent' && (
            <div className="space-y-5 py-4">
              <div className="rounded-2xl bg-[#ECFDF5] dark:bg-[#0D2E20] border border-[#A7F3D0] dark:border-[#14532D] p-4">
                <h3 className="font-display text-base font-bold text-[#065F46] dark:text-[#6EE7B7] mb-1">
                  Solicitação gerada para o WhatsApp da CBLABEL!
                </h3>
                <p className="text-xs sm:text-sm text-[#047857] dark:text-[#A7F3D0] leading-relaxed">
                  Caso o WhatsApp não tenha aberto automaticamente, clique no botão abaixo para
                  enviar seu pedido ou copie a mensagem pronta.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] p-4">
                <p className="text-xs font-semibold text-[#5A5266] dark:text-[#B3A8C4] mb-2">
                  Pré-visualização da mensagem
                </p>
                <pre className="whitespace-pre-wrap font-sans text-xs text-[#181320] dark:text-[#F6F4FA] leading-relaxed max-h-64 overflow-y-auto">
                  {generatedMessage}
                </pre>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-5 py-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm sm:text-base transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Abrir no WhatsApp (+55 85 9676-7601)</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="w-full min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8D1E2] dark:border-[#342945] bg-white dark:bg-[#1A1423] text-sm font-semibold cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#15803D]" />
                      <span>Mensagem copiada!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar mensagem do pedido</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    setStep('cart');
                    onClose();
                  }}
                  className="w-full min-h-[42px] px-4 py-2 text-xs font-semibold text-[#5A5266] dark:text-[#B3A8C4] hover:text-[#181320] dark:hover:text-white cursor-pointer"
                >
                  Limpar carrinho e voltar ao catálogo
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {step === 'cart' && items.length > 0 && (
          <div className="px-5 py-4 border-t border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4B4457] dark:text-[#C7BFD4]">Total do pedido</span>
              <span className="font-display font-extrabold text-base text-[#181320] dark:text-[#F6F4FA] tabular-nums">
                {totalUnits.toLocaleString('pt-BR')} unidades
              </span>
            </div>
            <p className="text-xs text-[#5A5266] dark:text-[#B3A8C4]">
              Os valores são informados sob orçamento diretamente pela equipe CBLABEL.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D8D1E2] dark:border-[#342945] bg-white dark:bg-[#1A1423] text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] cursor-pointer"
              >
                Continuar adicionando
              </button>
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FF572D] hover:bg-[#E8471E] text-[#181320] font-bold text-sm cursor-pointer"
              >
                Solicitar orçamento
              </button>
            </div>
          </div>
        )}

        {step === 'checkout' && (
          <div className="px-5 py-4 border-t border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C]">
            <button
              type="submit"
              form="checkout-form"
              className="w-full min-h-[48px] px-5 py-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Enviar pedido pelo WhatsApp</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
