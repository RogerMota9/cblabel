import { Clock, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/catalog';

export function CompanyFooter() {
  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com a CBLABEL sobre copos personalizados.'
  )}`;

  return (
    <footer
      id="contato"
      className="border-t border-[#E8E4EE] dark:border-[#2D233B] bg-[#F8F7FA] dark:bg-[#15101C] text-[#181320] dark:text-[#F6F4FA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Moved concise tagline + quick actions */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-lg font-extrabold text-[#181320] dark:text-[#F6F4FA]">
              Copos personalizados do seu jeito!
            </h2>
            <p className="text-sm text-[#4B4457] dark:text-[#C7BFD4] leading-relaxed">
              Transformamos suas ideias em copos personalizados com impressão 360°, cores
              vibrantes e acabamento de alta qualidade.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#6EE7B7] hover:underline"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>+55 85 9676-7601</span>
              </a>
              <span aria-hidden="true" className="text-[#CBC4D6] dark:text-[#3A2E4D]">
                ·
              </span>
              <a
                href="https://www.instagram.com/cblabel_/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8500A8] dark:text-[#C7E82B] hover:underline"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>@cblabel_</span>
              </a>
            </div>
          </div>

          {/* Store Address & Email */}
          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="flex items-center gap-2 font-bold text-[#181320] dark:text-[#F6F4FA]">
              <MapPin
                className="w-4 h-4 text-[#8500A8] dark:text-[#C7E82B] shrink-0"
                aria-hidden="true"
              />
              <span>Endereço e E-mail</span>
            </div>
            <p className="text-[#4B4457] dark:text-[#C7BFD4] leading-relaxed">
              R. Noé Sales Bezerra, 109 - Jaçanaú, Maracanaú - CE, 61915-025, Brasil.
            </p>
            <a
              href="mailto:comercial.cblabel@gmail.com"
              className="inline-flex items-center gap-2 text-[#4B4457] dark:text-[#C7BFD4] hover:text-[#8500A8] dark:hover:text-[#C7E82B] transition-colors break-all"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>comercial.cblabel@gmail.com</span>
            </a>
          </div>

          {/* Store Hours */}
          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="flex items-center gap-2 font-bold text-[#181320] dark:text-[#F6F4FA]">
              <Clock
                className="w-4 h-4 text-[#8500A8] dark:text-[#C7E82B] shrink-0"
                aria-hidden="true"
              />
              <span>Horário de funcionamento</span>
            </div>
            <dl className="space-y-1.5 text-[#4B4457] dark:text-[#C7BFD4]">
              <div className="flex justify-between gap-3">
                <dt>Segunda a sexta</dt>
                <dd className="font-medium text-[#181320] dark:text-[#F6F4FA] tabular-nums">
                  08h às 12h e 13h às 17h
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Sábado e domingo</dt>
                <dd>Fechado</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#E8E4EE] dark:border-[#2D233B] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5A5266] dark:text-[#B3A8C4]">
          <p>© {new Date().getFullYear()} CBLABEL · Catálogo Digital</p>
          <p>Orçamentos personalizados pelo WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}
