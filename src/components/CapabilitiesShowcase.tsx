import type { ServiceCategory } from '../data/services';
import type { Language } from './Header';
import { StudioImage } from './StudioImage';

interface CapabilitiesShowcaseProps {
  lang: Language;
  onSelectCategory: (category: ServiceCategory) => void;
}

export function CapabilitiesShowcase({ lang, onSelectCategory }: CapabilitiesShowcaseProps) {
  const isUrdu = lang === 'ur';

  const pillars: Array<{
    number: string;
    category: ServiceCategory;
    image: string;
    titleUr: string;
    titleEn: string;
    descUr: string;
    descEn: string;
    metaUr: string;
    metaEn: string;
    spanClass: string;
  }> = [
    {
      number: '01',
      category: 'copy-print',
      image: '/src/assets/images/service_document_desk_1795868979258.jpg',
      titleUr: 'فوٹو کاپی، پرنٹنگ، اسکیننگ اور لیمینیشن',
      titleEn: 'Photocopy, Laser Print, Scanning & Lamination',
      descUr:
        'تعلیمی اسناد، دفتری کاغذات اور کتابوں کی تیز رفتار بلیک اینڈ وائٹ یا کلر کاپی اور مضبوط لیمینیشن۔',
      descEn:
        'High-speed monochrome and color copying, crisp PDF scanning, and protective certificate lamination.',
      metaUr: 'فوری تیاری · سنگل و ڈبل سائیڈ',
      metaEn: 'Fast turnaround · Single & double-sided',
      spanClass: 'lg:col-span-6',
    },
    {
      number: '02',
      category: 'photo-studio',
      image: '/src/assets/images/service_passport_studio_1795868978205.jpg',
      titleUr: 'پاسپورٹ سائز تصاویر اور ارجنٹ سٹوڈیو پرنٹ',
      titleEn: 'Passport Portraits & Express Glossy Prints',
      descUr:
        'شناختی کارڈ، ویزا اور تعلیمی داخلوں کے لیے معیاری اسٹوڈیو لائٹنگ میں تصاویر چند منٹوں میں۔',
      descEn:
        'Clean studio-lit passport, CNIC, and visa portrait sets printed on glossy photo stock in minutes.',
      metaUr: 'نیلا و سفید بیک گراؤنڈ · گلوسی فنش',
      metaEn: 'Blue & white backdrop · Glossy finish',
      spanClass: 'lg:col-span-3',
    },
    {
      number: '03',
      category: 'commercial-print',
      image: '/src/assets/images/service_commercial_printing_1795868978028.jpg',
      titleUr: 'شادی کارڈز، وزٹنگ کارڈز، PVC کارڈ اور پینا فلیکس',
      titleEn: 'Wedding Cards, PVC IDs & Panaflex Banners',
      descUr:
        'تقاریب کے کارڈز، دکانوں کے سائن بورڈز، رسید بکس اور اسٹیکر پرنٹنگ کی مکمل کمرشل سہولت۔',
      descEn:
        'Custom wedding stationery, business cards, school PVC IDs, receipt books, and outdoor flex banners.',
      metaUr: 'اردو انگلش ڈیزائن · مکمل کمرشل پرنٹنگ',
      metaEn: 'Custom layout · Commercial print runs',
      spanClass: 'lg:col-span-3',
    },
  ];

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs sm:text-sm text-[#4B627D] font-latin">
              {isUrdu ? 'سٹوڈیو کے بنیادی شعبے' : 'Core Studio Departments'}
            </p>
            <h2
              className={`mt-1 font-bold text-[#092C55] text-balance ${
                isUrdu
                  ? 'font-urdu text-2xl sm:text-3xl leading-[1.9]'
                  : 'font-latin text-2xl sm:text-3xl tracking-tight'
              }`}
            >
              {isUrdu ? 'معیاری پرنٹنگ اور جدید سٹوڈیو کا مرکز' : 'Built for Everyday & Commercial Print Needs'}
            </h2>
          </div>
          <p
            className={`text-sm text-[#4B627D] max-w-md ${
              isUrdu ? 'font-urdu leading-[2]' : 'font-latin'
            }`}
          >
            {isUrdu
              ? 'کسی بھی شعبے پر کلک کر کے متعلقہ تمام سہولیات دیکھیں۔'
              : 'Select any department below to filter its full service list.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {pillars.map((pillar) => (
            <button
              key={pillar.number}
              type="button"
              onClick={() => onSelectCategory(pillar.category)}
              className={`${pillar.spanClass} group text-start bg-white border border-[#DCE4F0] hover:border-[#1256A5] rounded-2xl overflow-hidden transition-colors duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5]`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAF0F8] border-b border-[#DCE4F0]">
                <StudioImage
                  src={pillar.image}
                  alt={isUrdu ? pillar.titleUr : pillar.titleEn}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#4B627D]">
                    <span className="font-latin font-semibold text-[#1256A5] tabular-nums">
                      {pillar.number}.
                    </span>
                    <span className={isUrdu ? 'font-urdu' : 'font-latin'}>
                      {isUrdu ? pillar.metaUr : pillar.metaEn}
                    </span>
                  </div>
                  <h3
                    className={`mt-2 font-bold text-[#092C55] group-hover:text-[#1256A5] transition-colors duration-150 ${
                      isUrdu ? 'font-urdu text-lg leading-[1.95]' : 'font-latin text-lg leading-snug'
                    }`}
                  >
                    {isUrdu ? pillar.titleUr : pillar.titleEn}
                  </h3>
                  <p
                    className={`mt-2 text-sm text-[#4B627D] ${
                      isUrdu ? 'font-urdu leading-[2.05]' : 'font-latin leading-relaxed'
                    }`}
                  >
                    {isUrdu ? pillar.descUr : pillar.descEn}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 border-t border-[#EDF2F7] text-xs font-semibold text-[#1256A5] ${
                    isUrdu ? 'font-urdu' : 'font-latin'
                  }`}
                >
                  {isUrdu ? 'متعلقہ سہولیات دیکھیں' : 'View matching services'}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
