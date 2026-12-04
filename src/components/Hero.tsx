import { Instagram, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/catalog';

export function Hero() {
  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com a CBLABEL sobre copos personalizados.'
  )}`;

  return (
    <section
      id="inicio"
      className="border-b border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src="/assets/aistudio/image_9cb74138.png"
                alt="Logo CBLABEL"
                referrerPolicy="no-referrer"
                className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-contain bg-[#C7E82B] shrink-0 shadow-sm"
              />
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#181320] dark:text-[#F6F4FA]">
                  CBLABEL
                </h1>
                <p className="text-sm sm:text-base font-medium text-[#8500A8] dark:text-[#C7E82B]">
                  Copos personalizados com impressão digital 360°
                </p>
              </div>
            </div>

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
                <span>WhatsApp: +55 85 9676-7601</span>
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
                className="w-full h-48 sm:h-60 lg:h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
