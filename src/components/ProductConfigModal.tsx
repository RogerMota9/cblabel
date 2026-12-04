import { AlertCircle, Check, Info, Minus, Plus, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  BUCKS_LID_COLORS,
  INTERIOR_COLORS,
  STRAW_COLORS,
  getMinQtyForConfig,
} from '../data/catalog';
import {
  CartItem,
  CartItemConfig,
  ColorOption,
  CupCapacity,
  CupFinish,
  LanyardWidth,
  LidOption,
  ProductDefinition,
} from '../types/catalog';

interface ProductConfigModalProps {
  product: ProductDefinition | null;
  editingItem?: CartItem | null;
  onClose: () => void;
  onSaveItem: (item: CartItem, isEdit: boolean) => void;
}

function ColorSwatchGrid({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: ColorOption[];
  selected: string;
  onSelect: (name: string) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-sm font-semibold text-[#181320] dark:text-[#F6F4FA]">
          {label}
        </span>
        <span className="text-xs font-medium text-[#8500A8] dark:text-[#C7E82B]">
          {selected}
        </span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {options.map((color) => {
          const isSelected = selected === color.name;
          return (
            <button
              key={color.name}
              type="button"
              onClick={() => onSelect(color.name)}
              className={`min-h-[42px] px-2.5 py-2 rounded-xl border text-left flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8]/8 dark:bg-[#C7E82B]/15 text-[#181320] dark:text-[#F6F4FA]'
                  : 'border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#1A1423] text-[#4B4457] dark:text-[#C7BFD4] hover:border-[#8500A8]/50'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full shrink-0 ${
                  color.needsBorder ? 'border border-[#CBC4D6]' : ''
                }`}
                style={{ backgroundColor: color.hex }}
                aria-hidden="true"
              />
              <span className="truncate">{color.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProductConfigModal({
  product,
  editingItem,
  onClose,
  onSaveItem,
}: ProductConfigModalProps) {
  const [capacity, setCapacity] = useState<CupCapacity>('550 ml');
  const [finish, setFinish] = useState<CupFinish>('Tradicional');
  const [interiorColor, setInteriorColor] = useState<string>('Branco (padrão)');
  const [lidOption, setLidOption] = useState<LidOption>('Sem tampa');
  const [strawColor, setStrawColor] = useState<string>(STRAW_COLORS[0].name);
  const [bucksLidColor, setBucksLidColor] = useState<string>(BUCKS_LID_COLORS[7].name);
  const [withHook, setWithHook] = useState<boolean>(false);
  const [borrachaTarget, setBorrachaTarget] = useState<
    'Copo 400 ml' | 'Copo 550 ml' | '400 ml e 550 ml'
  >('400 ml e 550 ml');
  const [lanyardWidth, setLanyardWidth] = useState<LanyardWidth>('15 mm');
  const [withRing, setWithRing] = useState<boolean>(true);
  const [colorNotes, setColorNotes] = useState<string>('');
  const [qtyInput, setQtyInput] = useState<string>('30');
  const [touchedSubmit, setTouchedSubmit] = useState<boolean>(false);

  useEffect(() => {
    if (!product) return;

    setTouchedSubmit(false);

    if (editingItem) {
      const cfg = editingItem.config;
      setCapacity(
        cfg.capacity ??
          (product.kind === 'cup-400' ? '400 ml' : '550 ml')
      );
      setFinish(
        cfg.finish ??
          product.fixedFinish ??
          product.defaultFinish ??
          'Tradicional'
      );
      setInteriorColor(cfg.interiorColor ?? 'Branco (padrão)');
      setLidOption(cfg.lidOption ?? product.defaultLid ?? 'Sem tampa');
      setStrawColor(cfg.strawColor ?? STRAW_COLORS[0].name);
      setBucksLidColor(cfg.bucksLidColor ?? BUCKS_LID_COLORS[7].name);
      setWithHook(Boolean(cfg.withHook));
      setBorrachaTarget(cfg.borrachaTarget ?? '400 ml e 550 ml');
      setLanyardWidth(cfg.lanyardWidth ?? product.defaultLanyardWidth ?? '15 mm');
      setWithRing(cfg.withRing ?? true);
      setColorNotes(cfg.colorNotes ?? '');
      setQtyInput(String(editingItem.quantity));
      return;
    }

    const initialCap: CupCapacity =
      product.kind === 'cup-400'
        ? '400 ml'
        : product.kind === 'cup-transparent'
          ? '550 ml'
          : '550 ml';
    const initialFinish: CupFinish =
      product.fixedFinish ?? product.defaultFinish ?? 'Tradicional';
    const initialHook = Boolean(product.requiresHook);

    setCapacity(initialCap);
    setFinish(initialFinish);
    setInteriorColor('Branco (padrão)');
    setLidOption(product.defaultLid ?? 'Sem tampa');
    setStrawColor(STRAW_COLORS[0].name);
    setBucksLidColor(BUCKS_LID_COLORS[7].name);
    setWithHook(initialHook);
    setBorrachaTarget('400 ml e 550 ml');
    setLanyardWidth(product.defaultLanyardWidth ?? '15 mm');
    setWithRing(true);
    setColorNotes('');

    const min = getMinQtyForConfig(product, initialFinish, initialHook);
    setQtyInput(String(min));
  }, [product, editingItem]);

  useEffect(() => {
    if (!product) return;
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [product, onClose]);

  if (!product) return null;

  const isCup =
    product.kind === 'cup-550' ||
    product.kind === 'cup-400' ||
    product.kind === 'cup-transparent';

  const effectiveMinQty = getMinQtyForConfig(
    product,
    isCup ? finish : undefined,
    isCup && capacity === '550 ml' ? withHook : false
  );

  const parsedQty = Number.parseInt(qtyInput, 10);
  const isQtyValid = Number.isFinite(parsedQty) && parsedQty >= effectiveMinQty;
  const canCustomInterior = isQtyValid && parsedQty >= 1000;

  // Enforce interior white if qty drops below 1000
  const displayedInteriorColor = canCustomInterior ? interiorColor : 'Branco (padrão)';

  const handleCapacityChange = (newCap: CupCapacity) => {
    setCapacity(newCap);
    if (newCap === '400 ml') {
      // Gancho is exclusive to 550 ml; Tampa Tradicional is exclusive to 550 ml
      setWithHook(false);
      if (lidOption === 'Tampa Tradicional com Canudo') {
        setLidOption('Sem tampa');
      }
    } else {
      // Tampa Bolha and Tampa Bucks are exclusive to 400 ml
      if (lidOption === 'Tampa Bolha com Canudo' || lidOption === 'Tampa Bucks') {
        setLidOption('Sem tampa');
      }
    }
  };

  const handleFinishChange = (newFinish: CupFinish) => {
    setFinish(newFinish);
    const nextMin = getMinQtyForConfig(product, newFinish, withHook);
    if (!Number.isFinite(parsedQty) || parsedQty < nextMin) {
      setQtyInput(String(nextMin));
    }
  };

  const handleHookToggle = (checked: boolean) => {
    if (capacity !== '550 ml') return;
    setWithHook(checked);
    if (checked) {
      const nextMin = getMinQtyForConfig(product, finish, true);
      if (!Number.isFinite(parsedQty) || parsedQty < nextMin) {
        setQtyInput(String(nextMin));
      }
    }
  };

  const stepQuantity = (delta: number) => {
    const current = Number.isFinite(parsedQty) ? parsedQty : effectiveMinQty;
    const next = Math.max(effectiveMinQty, current + delta);
    setQtyInput(String(next));
  };

  const quickPresets = Array.from(
    new Set([effectiveMinQty, 100, 200, 500, 1000].filter((n) => n >= effectiveMinQty))
  ).slice(0, 4);

  const availableLids: LidOption[] =
    capacity === '550 ml'
      ? product.requiresLid
        ? ['Tampa Tradicional com Canudo']
        : ['Sem tampa', 'Tampa Tradicional com Canudo']
      : product.requiresLid && product.defaultLid
        ? [product.defaultLid]
        : ['Sem tampa', 'Tampa Bolha com Canudo', 'Tampa Bucks'];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouchedSubmit(true);

    if (!isQtyValid) {
      return;
    }

    const config: CartItemConfig = {};

    if (isCup) {
      config.capacity = capacity;
      config.finish = finish;
      if (finish !== 'Transparente') {
        config.interiorColor = displayedInteriorColor;
      }
      config.lidOption = lidOption;
      if (
        lidOption === 'Tampa Tradicional com Canudo' ||
        lidOption === 'Tampa Bolha com Canudo'
      ) {
        config.strawColor = strawColor;
      }
      if (lidOption === 'Tampa Bucks') {
        config.bucksLidColor = bucksLidColor;
      }
      if (capacity === '550 ml' && withHook) {
        config.withHook = true;
      }
    } else if (product.kind === 'borracha-cristal') {
      config.borrachaTarget = borrachaTarget;
    } else if (product.kind === 'tirante') {
      config.lanyardWidth = lanyardWidth;
      config.withRing = withRing;
    }

    if (colorNotes.trim()) {
      config.colorNotes = colorNotes.trim();
    }

    const displayName =
      product.kind === 'tirante'
        ? `Tirante ${lanyardWidth} com Argola`
        : product.kind === 'cup-transparent'
          ? `Copo Transparente ${capacity}`
          : product.name;

    const item: CartItem = {
      uid: editingItem?.uid ?? `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productId: product.id,
      productName: displayName,
      image: product.image,
      category: product.category,
      quantity: parsedQty,
      minQty: effectiveMinQty,
      config,
    };

    onSaveItem(item, Boolean(editingItem));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="w-full sm:max-w-xl max-h-[92dvh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#1A1423] border border-[#E8E4EE] dark:border-[#2D233B] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle on mobile */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-[#D8D1E2] dark:bg-[#3A2E4D]" />
        </div>

        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E8E4EE] dark:border-[#2D233B] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-xl object-contain bg-white border border-[#E8E4EE] p-1 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#8500A8] dark:text-[#C7E82B]">
                {product.sizeLabel} · Mínimo {effectiveMinQty.toLocaleString('pt-BR')} unid.
              </p>
              <h2
                id="modal-product-title"
                className="font-display text-lg font-bold text-[#181320] dark:text-[#F6F4FA] leading-snug"
              >
                {product.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar configuração do produto"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#5A5266] dark:text-[#B3A8C4] hover:bg-[#F8F7FA] dark:hover:bg-[#251C32] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Config Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Transparent cup capacity selector */}
          {product.kind === 'cup-transparent' && (
            <div>
              <span className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-2">
                Tamanho do copo
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(['400 ml', '550 ml'] as CupCapacity[]).map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => handleCapacityChange(cap)}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                      capacity === cap
                        ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8] text-white dark:bg-[#C7E82B] dark:text-[#181320]'
                        : 'border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] text-[#181320] dark:text-[#F6F4FA]'
                    }`}
                  >
                    Copo {cap}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Finish selector for 550ml / 400ml non-fixed cups */}
          {isCup && !product.fixedFinish && (
            <div>
              <span className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-2">
                Modelo / Acabamento
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(['Tradicional', 'Metalizado'] as CupFinish[]).map((itemFinish) => (
                  <button
                    key={itemFinish}
                    type="button"
                    onClick={() => handleFinishChange(itemFinish)}
                    className={`min-h-[44px] px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      finish === itemFinish
                        ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8]/8 dark:bg-[#C7E82B]/15'
                        : 'border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C]'
                    }`}
                  >
                    <span className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA]">
                      {itemFinish}
                    </span>
                    <span className="block text-xs text-[#5A5266] dark:text-[#B3A8C4]">
                      {itemFinish === 'Metalizado' ? 'Mín. 100 unidades' : 'Mín. 30 unidades'}
                    </span>
                  </button>
                ))}
              </div>
              {finish === 'Metalizado' && (
                <p className="mt-2 text-xs text-[#5A5266] dark:text-[#B3A8C4]">
                  O aspecto metalizado se evidencia mais no branco e em cores claras. Artes com
                  paleta totalmente clara perdem destaque.
                </p>
              )}
            </div>
          )}

          {/* Quantity with Strict Validation */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="modal-qty-input"
                className="text-sm font-semibold text-[#181320] dark:text-[#F6F4FA]"
              >
                Quantidade de unidades
              </label>
              <span className="text-xs font-medium text-[#5A5266] dark:text-[#B3A8C4] tabular-nums">
                Mínimo: {effectiveMinQty.toLocaleString('pt-BR')} unid.
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepQuantity(-10)}
                aria-label="Diminuir 10 unidades"
                className="min-h-[46px] min-w-[46px] inline-flex items-center justify-center rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] text-[#181320] dark:text-[#F6F4FA] hover:border-[#8500A8] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <input
                id="modal-qty-input"
                type="number"
                inputMode="numeric"
                min={effectiveMinQty}
                step={1}
                value={qtyInput}
                onChange={(e) => setQtyInput(e.target.value)}
                className={`flex-1 min-h-[46px] px-4 rounded-xl border text-center text-base font-bold tabular-nums bg-white dark:bg-[#110D16] text-[#181320] dark:text-[#F6F4FA] focus:outline-2 focus:outline-[#8500A8] ${
                  !isQtyValid
                    ? 'border-[#DC2626]'
                    : 'border-[#E8E4EE] dark:border-[#2D233B]'
                }`}
              />

              <button
                type="button"
                onClick={() => stepQuantity(10)}
                aria-label="Aumentar 10 unidades"
                className="min-h-[46px] min-w-[46px] inline-flex items-center justify-center rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] text-[#181320] dark:text-[#F6F4FA] hover:border-[#8500A8] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-2.5">
              {quickPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQtyInput(String(preset))}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    parsedQty === preset
                      ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8]/10 dark:bg-[#C7E82B]/15 text-[#8500A8] dark:text-[#C7E82B]'
                      : 'border-[#E8E4EE] dark:border-[#2D233B] text-[#5A5266] dark:text-[#B3A8C4] hover:border-[#8500A8]/50'
                  }`}
                >
                  {preset.toLocaleString('pt-BR')} unid.
                </button>
              ))}
            </div>

            {!isQtyValid && (
              <div
                role="alert"
                className="mt-2.5 p-3 rounded-xl bg-[#FEF2F2] dark:bg-[#3A1216] border border-[#FECACA] dark:border-[#7F1D1D] flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-2 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Quantidade mínima exigida para esta opção:{' '}
                    <strong className="tabular-nums">
                      {effectiveMinQty.toLocaleString('pt-BR')} unidades
                    </strong>
                    .
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setQtyInput(String(effectiveMinQty))}
                  className="text-xs font-bold underline text-[#B91C1C] dark:text-[#FCA5A5] shrink-0 cursor-pointer"
                >
                  Ajustar
                </button>
              </div>
            )}
          </div>

          {/* Interior color (only non-transparent cups) */}
          {isCup && finish !== 'Transparente' && (
            <div>
              {canCustomInterior ? (
                <ColorSwatchGrid
                  label="Cor do interior do copo"
                  options={INTERIOR_COLORS}
                  selected={interiorColor}
                  onSelect={setInteriorColor}
                />
              ) : (
                <div className="p-3.5 rounded-xl bg-[#F8F7FA] dark:bg-[#15101C] border border-[#E8E4EE] dark:border-[#2D233B] flex items-start gap-2.5">
                  <Info
                    className="w-4 h-4 text-[#8500A8] dark:text-[#C7E82B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs text-[#4B4457] dark:text-[#C7BFD4] leading-relaxed">
                    <span className="font-semibold text-[#181320] dark:text-[#F6F4FA]">
                      Cor do interior: Branco (padrão).
                    </span>{' '}
                    Alteração de cor do interior disponível somente a partir de{' '}
                    <strong className="tabular-nums">1.000 unidades</strong>.
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Compatible Lid & Straw / Bucks color options */}
          {isCup && (
            <div className="space-y-4">
              <div>
                <span className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-2">
                  Opções de tampa compatíveis ({capacity})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {availableLids.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setLidOption(option)}
                      className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 text-sm font-medium transition-colors cursor-pointer ${
                        lidOption === option
                          ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8]/8 dark:bg-[#C7E82B]/15 text-[#181320] dark:text-[#F6F4FA]'
                          : 'border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] text-[#4B4457] dark:text-[#C7BFD4]'
                      }`}
                    >
                      <span>{option}</span>
                      {lidOption === option && (
                        <Check className="w-4 h-4 text-[#8500A8] dark:text-[#C7E82B] shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-[#5A5266] dark:text-[#B3A8C4]">
                  {capacity === '550 ml'
                    ? 'A tampa tradicional com canudo é transparente padrão e vendida somente junto com o copo de 550 ml.'
                    : 'As tampas Bolha com canudo e Bucks são vendidas somente junto com o copo de 400 ml.'}
                </p>
              </div>

              {(lidOption === 'Tampa Tradicional com Canudo' ||
                lidOption === 'Tampa Bolha com Canudo') && (
                <ColorSwatchGrid
                  label="Cor do canudo"
                  options={STRAW_COLORS}
                  selected={strawColor}
                  onSelect={setStrawColor}
                />
              )}

              {lidOption === 'Tampa Bucks' && (
                <ColorSwatchGrid
                  label="Cor da Tampa Bucks"
                  options={BUCKS_LID_COLORS}
                  selected={bucksLidColor}
                  onSelect={setBucksLidColor}
                />
              )}
            </div>
          )}

          {/* Gancho para tirante (Exclusive to 550 ml >= 500 units) */}
          {isCup && (
            <div>
              {capacity === '550 ml' ? (
                <div className="p-3.5 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C]">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={withHook}
                      disabled={Boolean(product.requiresHook)}
                      onChange={(e) => handleHookToggle(e.target.checked)}
                      className="mt-1 h-5 w-5 rounded border-[#CBC4D6] accent-[#8500A8] cursor-pointer shrink-0"
                    />
                    <div className="text-sm">
                      <span className="font-semibold text-[#181320] dark:text-[#F6F4FA] block">
                        Incluir gancho para tirante na borda do copo
                      </span>
                      <span className="text-xs text-[#5A5266] dark:text-[#B3A8C4] block mt-0.5">
                        Disponível apenas no copo de 550 ml, com pedido mínimo de 500 unidades.
                      </span>
                    </div>
                  </label>
                </div>
              ) : (
                <div className="p-3 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] text-xs text-[#5A5266] dark:text-[#B3A8C4]">
                  Gancho para tirante não disponível no copo de 400 ml (exclusivo do copo de 550 ml a
                  partir de 500 unidades). Para usar tirante no copo de 400 ml, utilize a Borracha
                  Cristal.
                </div>
              )}
            </div>
          )}

          {/* Borracha Cristal options */}
          {product.kind === 'borracha-cristal' && (
            <div>
              <span className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-2">
                Para qual tamanho de copo?
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  ['Copo 400 ml', 'Copo 550 ml', '400 ml e 550 ml'] as const
                ).map((target) => (
                  <button
                    key={target}
                    type="button"
                    onClick={() => setBorrachaTarget(target)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      borrachaTarget === target
                        ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8] text-white dark:bg-[#C7E82B] dark:text-[#181320]'
                        : 'border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] text-[#181320] dark:text-[#F6F4FA]'
                    }`}
                  >
                    {target}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#5A5266] dark:text-[#B3A8C4]">
                Modelo transparente padrão, indicado para copos de 400 ml e 550 ml.
              </p>
            </div>
          )}

          {/* Tirante options */}
          {product.kind === 'tirante' && (
            <div className="space-y-4">
              <div>
                <span className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-2">
                  Largura do tirante
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['15 mm', '20 mm'] as LanyardWidth[]).map((width) => (
                    <button
                      key={width}
                      type="button"
                      onClick={() => setLanyardWidth(width)}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                        lanyardWidth === width
                          ? 'border-[#8500A8] dark:border-[#C7E82B] bg-[#8500A8] text-white dark:bg-[#C7E82B] dark:text-[#181320]'
                          : 'border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] text-[#181320] dark:text-[#F6F4FA]'
                      }`}
                    >
                      Tirante {width}
                    </button>
                  ))}
                </div>
              </div>

              <label className="p-3.5 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={withRing}
                  onChange={(e) => setWithRing(e.target.checked)}
                  className="h-5 w-5 rounded border-[#CBC4D6] accent-[#8500A8] cursor-pointer shrink-0"
                />
                <span className="text-sm font-medium text-[#181320] dark:text-[#F6F4FA]">
                  Incluir argola metálica
                </span>
              </label>
            </div>
          )}

          {/* Optional note for item */}
          <div>
            <label
              htmlFor="modal-item-notes"
              className="block text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] mb-1.5"
            >
              Detalhes da personalização deste item (opcional)
            </label>
            <input
              id="modal-item-notes"
              type="text"
              value={colorNotes}
              onChange={(e) => setColorNotes(e.target.value)}
              placeholder="Ex.: cores predominantes, tema do evento, logotipo..."
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#110D16] text-sm text-[#181320] dark:text-[#F6F4FA] placeholder:text-[#8E869B] focus:outline-2 focus:outline-[#8500A8]"
            />
          </div>

          {touchedSubmit && !isQtyValid && (
            <p className="text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
              Corrija a quantidade mínima antes de adicionar este item ao pedido.
            </p>
          )}
        </form>

        {/* Footer CTA */}
        <div className="px-5 py-4 border-t border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D8D1E2] dark:border-[#342945] bg-white dark:bg-[#1A1423] text-sm font-semibold text-[#181320] dark:text-[#F6F4FA] cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={(e) => handleSubmit(e)}
            disabled={!isQtyValid}
            className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#FF572D] hover:bg-[#E8471E] disabled:opacity-50 disabled:cursor-not-allowed text-[#181320] font-bold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
          >
            {editingItem ? 'Salvar alterações' : 'Adicionar ao pedido'}
          </button>
        </div>
      </div>
    </div>
  );
}
