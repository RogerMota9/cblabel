import { Moon, ShoppingBag, Sun } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  cartItemCount: number;
  totalUnits: number;
  onOpenCart: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  cartItemCount,
  totalUnits,
  onOpenCart,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 sm:h-[72px] bg-white/95 dark:bg-[#110D16]/95 backdrop-blur-md border-b border-[#E8E4EE] dark:border-[#2D233B]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo + Name */}
        <a
          href="#inicio"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8500A8] rounded-xl"
        >
          <img
            src="/assets/aistudio/image_9cb74138.png"
            alt="Logo CBLABEL"
            referrerPolicy="no-referrer"
            className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl object-contain bg-[#C7E82B] shrink-0 shadow-xs"
          />
          <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#181320] dark:text-[#F6F4FA] whitespace-nowrap">
            CBLABEL
          </span>
        </a>

        {/* Theme Toggle + Cart */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#1A1423] text-[#181320] dark:text-[#F6F4FA] hover:border-[#8500A8] dark:hover:border-[#C7E82B] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-[#C7E82B]" aria-hidden="true" />
            ) : (
              <Moon className="w-5 h-5 text-[#8500A8]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho de orçamento com ${cartItemCount} itens (${totalUnits} unidades)`}
            className="min-h-[44px] px-3.5 sm:px-4 inline-flex items-center gap-2 rounded-xl bg-[#8500A8] hover:bg-[#6E008C] text-white font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
          >
            <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Orçamento</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-md bg-[#C7E82B] text-[#181320] text-xs font-bold tabular-nums">
              {cartItemCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
