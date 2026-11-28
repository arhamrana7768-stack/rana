import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/services';
import type { Language } from './Header';

interface ContactFooterProps {
  lang: Language;
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const isUrdu = lang === 'ur';

  return (
    <>
      <section id="contact" className="py-12 sm:py-16 bg-white border-t border-[#DCE4F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm text-[#4B627D] font-latin">
                {isUrdu ? 'براہِ راست رابطہ اور پتہ' : 'Direct Studio Contact & Location'}
              </p>
              <h2
                className={`mt-1 font-bold text-[#092C55] ${
                  isUrdu
                    ? 'font-urdu text-2xl sm:text-3xl leading-[1.9]'
                    : 'font-latin text-2xl sm:text-3xl tracking-tight'
                }`}
              >
                {isUrdu ? 'ہم سے رابطہ کریں' : 'Visit or Call Our Harnoli Desk'}
              </h2>
              <p
                className={`mt-3 text-sm sm:text-base text-[#4B627D] max-w-xl ${
                  isUrdu ? 'font-urdu leading-[2.05]' : 'font-latin leading-relaxed'
                }`}
              >
                {isUrdu
                  ? 'کسی بھی فوٹو کاپی، پرنٹنگ آرڈر، نادرا ای سہولت یا شادی کارڈ کے ریٹ معلوم کرنے کے لیے فون یا واٹس ایپ پر رابطہ کریں۔'
                  : 'Call or message us on WhatsApp for bulk photocopy rates, urgent photo studio requests, wedding card samples, or e-Sahulat inquiries.'}
              </p>

              <div className="mt-6">
                <a
                  href={`https://wa.me/${STUDIO_INFO.primaryWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1256A5] hover:bg-[#092C55] rounded-xl transition-colors duration-150 whitespace-nowrap ${
                    isUrdu ? 'font-urdu' : 'font-latin'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{isUrdu ? 'WhatsApp پر رابطہ کریں' : 'Chat on WhatsApp'}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#F7F9FC] border border-[#DCE4F0] rounded-xl">
                <div className="flex items-center gap-2 text-xs text-[#4B627D]">
                  <Phone className="w-4 h-4 text-[#1256A5] shrink-0" />
                  <span className={isUrdu ? 'font-urdu' : 'font-latin'}>
                    {isUrdu ? 'فون اور واٹس ایپ نمبرز' : 'Phone & WhatsApp'}
                  </span>
                </div>
                <div className="mt-3 space-y-2 font-latin tabular-nums">
                  <a
                    href={`tel:${STUDIO_INFO.primaryPhone}`}
                    className="block text-base font-bold text-[#092C55] hover:text-[#1256A5] transition-colors"
                  >
                    {STUDIO_INFO.primaryPhoneFormatted}
                  </a>
                  <a
                    href={`tel:${STUDIO_INFO.secondaryPhone}`}
                    className="block text-base font-bold text-[#092C55] hover:text-[#1256A5] transition-colors"
                  >
                    {STUDIO_INFO.secondaryPhoneFormatted}
                  </a>
                </div>
              </div>

              <div className="p-5 bg-[#F7F9FC] border border-[#DCE4F0] rounded-xl">
                <div className="flex items-center gap-2 text-xs text-[#4B627D]">
                  <MapPin className="w-4 h-4 text-[#1256A5] shrink-0" />
                  <span className={isUrdu ? 'font-urdu' : 'font-latin'}>
                    {isUrdu ? 'سٹوڈیو کا پتہ' : 'Studio Address'}
                  </span>
                </div>
                <p
                  className={`mt-3 text-sm font-semibold text-[#092C55] ${
                    isUrdu ? 'font-urdu leading-[2]' : 'font-latin leading-relaxed'
                  }`}
                >
                  {isUrdu ? STUDIO_INFO.locationUr : STUDIO_INFO.locationEn}
                </p>
                <p
                  className={`mt-1 text-xs text-[#4B627D] ${
                    isUrdu ? 'font-urdu leading-[1.9]' : 'font-latin'
                  }`}
                >
                  {isUrdu ? 'روزانہ کھلا ہے · صبح تا شام' : 'Open Daily · Morning to Evening'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#092C55] text-white py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-start">
            <p className="font-latin text-base font-bold">{STUDIO_INFO.brandFullEn}</p>
            <p
              className={`mt-1 text-xs text-white/75 ${
                isUrdu ? 'font-urdu leading-[1.9]' : 'font-latin'
              }`}
            >
              {isUrdu
                ? `${STUDIO_INFO.locationUr} · ${STUDIO_INFO.taglineUr}`
                : `${STUDIO_INFO.locationEn} · ${STUDIO_INFO.taglineEn}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/80 font-latin">
            <a href="#home" className="hover:text-white transition-colors">
              {isUrdu ? 'ہوم' : 'Home'}
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              {isUrdu ? 'سہولیات' : 'Services'}
            </a>
            <a href="#order" className="hover:text-white transition-colors">
              {isUrdu ? 'آن لائن آرڈر' : 'Order'}
            </a>
            <span className="tabular-nums">{STUDIO_INFO.primaryPhone}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
