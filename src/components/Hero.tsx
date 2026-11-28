import { ArrowDownLeft, ArrowDownRight, Globe, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/services';
import type { Language } from './Header';
import { StudioImage } from './StudioImage';

interface HeroProps {
  lang: Language;
  onToggleLang: () => void;
  onOrderClick: () => void;
}

export function Hero({ lang, onToggleLang, onOrderClick }: HeroProps) {
  const isUrdu = lang === 'ur';

  const stats = isUrdu
    ? [
        { value: '24', label: 'مکمل سٹوڈیو و آن لائن سہولیات' },
        { value: '0300-6087768', label: 'فوری واٹس ایپ آرڈر ڈیسک' },
        { value: '15 منٹ', label: 'ارجنٹ پاسپورٹ و پرنٹ تیاری' },
        { value: 'ہرنولی', label: 'مین بازار، ضلع میانوالی' },
      ]
    : [
        { value: '24', label: 'Print, Studio & Online Services' },
        { value: '0300-6087768', label: 'Direct WhatsApp Order Desk' },
        { value: '15 min', label: 'Urgent Passport & Print Turnaround' },
        { value: 'Harnoli', label: 'Mianwali District, Punjab' },
      ];

  return (
    <section id="home" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Value Proposition Column */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-[#DCE4F0] rounded-2xl p-6 sm:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#EDF2F7]">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4B627D] font-latin">
                  <span className={isUrdu ? 'font-urdu text-sm' : ''}>
                    {isUrdu ? STUDIO_INFO.locationUr : STUDIO_INFO.locationEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{STUDIO_INFO.primaryPhoneFormatted}</span>
                </div>

                <button
                  type="button"
                  onClick={onToggleLang}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#092C55] bg-[#F1F5FA] hover:bg-[#E4ECF7] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5]"
                >
                  <Globe className="w-3.5 h-3.5 text-[#1256A5]" />
                  <span>{isUrdu ? 'English' : 'اردو'}</span>
                </button>
              </div>

              <h1
                className={`mt-7 font-bold text-[#092C55] text-balance ${
                  isUrdu
                    ? 'font-urdu text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.85]'
                    : 'font-latin text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.12] tracking-tight'
                }`}
              >
                {isUrdu
                  ? 'رانا راحیل فوٹو سٹیٹ اینڈ فوٹو سٹوڈیو'
                  : 'Rana Raheel Photo State & Photo Studio'}
              </h1>

              <p
                className={`mt-4 text-[#4B627D] max-w-2xl ${
                  isUrdu
                    ? 'font-urdu text-base sm:text-lg leading-[2.15]'
                    : 'font-latin text-base sm:text-lg leading-relaxed'
                }`}
              >
                {isUrdu
                  ? 'فوٹو کاپی، رنگین پرنٹنگ، پاسپورٹ سائز تصاویر، شادی کارڈز، پینا فلیکس اور نادرا ای سہولت سمیت تمام آن لائن سہولیات ایک ہی جگہ — کم وقت، مناسب قیمت، معیاری کام۔'
                  : 'Complete photocopy, laser color printing, urgent passport portraits, wedding cards, panaflex banners, and NADRA e-Sahulat online portals in Harnoli — fast turnaround at fair local rates.'}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EDF2F7] flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOrderClick}
                className={`inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#1256A5] hover:bg-[#092C55] rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5] ${
                  isUrdu ? 'font-urdu' : 'font-latin'
                }`}
              >
                <span>{isUrdu ? 'آن لائن آرڈر کریں' : 'Place Online Order'}</span>
                {isUrdu ? (
                  <ArrowDownLeft className="w-4 h-4 shrink-0" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 shrink-0" />
                )}
              </button>

              <a
                href={`https://wa.me/${STUDIO_INFO.primaryWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#092C55] bg-[#F1F5FA] hover:bg-[#E4ECF7] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5] ${
                  isUrdu ? 'font-urdu' : 'font-latin'
                }`}
              >
                <MessageCircle className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span className="font-latin tabular-nums">WhatsApp {STUDIO_INFO.primaryPhone}</span>
              </a>
            </div>
          </div>

          {/* Dominant Focal Visual Column */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-[#DCE4F0] bg-[#092C55] min-h-[260px] lg:min-h-full">
            <StudioImage
              src="/src/assets/images/hero_print_studio_1795868977811.jpg"
              alt={
                isUrdu
                  ? 'رانا راحیل فوٹو سٹیٹ اینڈ فوٹو سٹوڈیو ہرنولی کا اندرونی منظر'
                  : 'Interior of Rana Raheel Photo State & Photo Studio Harnoli'
              }
              caption={STUDIO_INFO.brandFullEn}
              className="w-full h-full object-cover lg:h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#092C55]/85 via-[#092C55]/25 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 p-6 text-white">
              <p className="text-xs text-white/80 font-latin">
                {STUDIO_INFO.brandFullEn}
              </p>
              <p
                className={`mt-1 text-base sm:text-lg font-semibold ${
                  isUrdu ? 'font-urdu leading-[2]' : 'font-latin'
                }`}
              >
                {isUrdu ? STUDIO_INFO.taglineUr : STUDIO_INFO.taglineEn}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Summary Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-[#DCE4F0] rounded-xl px-5 py-4"
            >
              <div
                className={`text-xl sm:text-2xl font-bold text-[#092C55] tabular-nums ${
                  isUrdu && /[\u0600-\u06FF]/.test(item.value) ? 'font-urdu leading-[1.8]' : 'font-latin'
                }`}
              >
                {item.value}
              </div>
              <div
                className={`mt-1 text-xs sm:text-sm text-[#4B627D] ${
                  isUrdu ? 'font-urdu leading-[1.9]' : 'font-latin'
                }`}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
