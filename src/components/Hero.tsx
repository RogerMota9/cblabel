import { Instagram, MessageCircle, Moon, ShoppingBag, Sun } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/catalog';

interface HeroProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  cartItemCount: number;
  totalUnits: number;
  onOpenCart: () => void;
}

export function Hero({
  theme,
  onToggleTheme,
  cartItemCount,
  totalUnits,
  onOpenCart,
}: HeroProps) {
  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com a CBLABEL sobre copos personalizados.'
  )}`;

  return (
    <section
      id="inicio"
      className="border-b border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-7 sm:py-9">
        {/* Top row inside Hero: Logo + Brand on left, Theme & Cart actions on right (no header bar) */}
        <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <img
              src="/assets/aistudio/image_9cb74138.png"
              alt="Logo CBLABEL"
              referrerPolicy="no-referrer"
              className="h-14 w-14 sm:h-20 sm:w-20 rounded-2xl object-contain bg-[#C7E82B] shrink-0 shadow-sm"
            />
            <div className="min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#181320] dark:text-[#F6F4FA]">
                CBLABEL
              </h1>
              <p className="hidden sm:block text-sm sm:text-base font-medium text-[#8500A8] dark:text-[#C7E82B]">
                Copos personalizados com impressão digital 360°
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
              title={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E8E4EE] dark:border-[#2D233B] bg-white dark:bg-[#1A1423] text-[#181320] dark:text-[#F6F4FA] hover:border-[#8500A8] dark:hover:border-[#C7E82B] transition-colors cursor-pointer"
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

        <p className="sm:hidden text-sm font-medium text-[#8500A8] dark:text-[#C7E82B] mb-3">
          Copos personalizados com impressão digital 360°
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm sm:text-base text-[#4B4457] dark:text-[#C7BFD4] leading-relaxed max-w-2xl">
              Somos a pioneira do Nordeste na fabricação de copos In Mold Label. Fabricamos
              copos personalizados com alta tecnologia, unindo durabilidade, qualidade e
              beleza.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href="https://www.instagram.com/cblabel_/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8D1E2] dark:border-[#342945] bg-white dark:bg-[#1A1423] hover:border-[#8500A8] dark:hover:border-[#C7E82B] text-[#181320] dark:text-[#F6F4FA] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Instagram
                  className="w-4 h-4 shrink-0 text-[#8500A8] dark:text-[#C7E82B]"
                  aria-hidden="true"
                />
                <span>@cblabel_</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E8E4EE] dark:border-[#2D233B] bg-[#140E1C] shadow-sm">
              <img
                src="/assets/products/hero-550ml-showcase.jpg"
                alt="Copos personalizados CBLABEL 550ml"
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
