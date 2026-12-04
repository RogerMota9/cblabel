import { Plus } from 'lucide-react';
import { useState } from 'react';
import { ProductDefinition } from '../types/catalog';

interface ProductCardProps {
  product: ProductDefinition;
  onSelect: (product: ProductDefinition) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col rounded-2xl bg-white dark:bg-[#1A1423] border border-[#E8E4EE] dark:border-[#2D233B] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative w-full aspect-[4/3] bg-white overflow-hidden border-b border-[#E8E4EE] dark:border-[#2D233B] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8500A8]"
        aria-label={`Selecionar opções para ${product.name}`}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain p-3 sm:p-4 transition-transform duration-200 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#F8F7FA] text-[#5A5266] text-center">
            <span className="font-display font-bold text-base text-[#181320]">
              {product.name}
            </span>
            <span className="text-xs mt-1">{product.sizeLabel}</span>
          </div>
        )}
      </button>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-[#5A5266] dark:text-[#B3A8C4] mb-1.5">
          <span className="text-[#8500A8] dark:text-[#C7E82B] font-semibold">
            {product.sizeLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{product.minQtyLabel}</span>
        </div>

        <h3 className="font-display text-lg font-bold text-[#181320] dark:text-[#F6F4FA] leading-snug mb-2">
          {product.name}
        </h3>

        <p className="text-sm text-[#4B4457] dark:text-[#C7BFD4] leading-relaxed mb-4 flex-1">
          {product.shortDescription}
        </p>

        <div className="pt-3 border-t border-[#F0ECF5] dark:border-[#282035]">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="w-full min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#8500A8] hover:bg-[#6E008C] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Adicionar ao pedido</span>
          </button>
        </div>
      </div>
    </article>
  );
}
