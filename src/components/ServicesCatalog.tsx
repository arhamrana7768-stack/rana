import { Search, X } from 'lucide-react';
import {
  CATEGORY_TABS,
  SERVICES,
  type ServiceCategory,
  type StudioService,
} from '../data/services';
import type { Language } from './Header';

interface ServicesCatalogProps {
  lang: Language;
  activeCategory: ServiceCategory;
  onCategoryChange: (category: ServiceCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedServiceId: string;
  onSelectService: (service: StudioService) => void;
}

export function ServicesCatalog({
  lang,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  selectedServiceId,
  onSelectService,
}: ServicesCatalogProps) {
  const isUrdu = lang === 'ur';
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      service.titleUr.toLowerCase().includes(normalizedQuery) ||
      service.titleEn.toLowerCase().includes(normalizedQuery) ||
      service.descUr.toLowerCase().includes(normalizedQuery) ||
      service.descEn.toLowerCase().includes(normalizedQuery) ||
      service.categoryLabelUr.toLowerCase().includes(normalizedQuery) ||
      service.categoryLabelEn.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section id="services" className="py-12 sm:py-16 border-t border-[#DCE4F0] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm text-[#4B627D] font-latin">
              {isUrdu ? 'فوٹو سٹیٹ · سٹوڈیو · آن لائن پورٹل' : 'Photocopy · Studio · Online Portals'}
            </p>
            <h2
              className={`mt-1 font-bold text-[#092C55] text-balance ${
                isUrdu
                  ? 'font-urdu text-2xl sm:text-3xl leading-[1.9]'
                  : 'font-latin text-2xl sm:text-3xl tracking-tight'
              }`}
            >
              {isUrdu ? 'ہماری تمام سہولیات' : 'Complete Studio Services'}
            </h2>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80">
            <Search
              className={`w-4 h-4 text-[#4B627D] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                isUrdu ? 'right-3.5' : 'left-3.5'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isUrdu ? 'سروس تلاش کریں (مثلاً نادرا، شادی کارڈ)...' : 'Search services (e.g. NADRA, CV, PVC)...'}
              aria-label={isUrdu ? 'سروس تلاش کریں' : 'Search services'}
              className={`w-full py-2.5 bg-[#F7F9FC] border border-[#DCE4F0] focus:border-[#1256A5] focus:outline-none rounded-xl text-sm text-[#092C55] placeholder:text-[#6B819B] ${
                isUrdu ? 'pr-10 pl-9 font-urdu' : 'pl-10 pr-9 font-latin'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={isUrdu ? 'تلاش صاف کریں' : 'Clear search'}
                className={`absolute top-1/2 -translate-y-1/2 p-1 text-[#4B627D] hover:text-[#092C55] cursor-pointer ${
                  isUrdu ? 'left-2.5' : 'right-2.5'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Segmented Controls */}
        <div
          role="tablist"
          aria-label={isUrdu ? 'سہولیات کی درجہ بندی' : 'Service Categories'}
          className="mt-7 flex items-center gap-1.5 p-1.5 bg-[#F1F5FA] border border-[#DCE4F0] rounded-xl overflow-x-auto"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5] ${
                  isActive
                    ? 'bg-white text-[#092C55] shadow-xs border border-[#DCE4F0]'
                    : 'text-[#4B627D] hover:text-[#092C55]'
                } ${isUrdu ? 'font-urdu' : 'font-latin'}`}
              >
                {isUrdu ? tab.labelUr : tab.labelEn}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-8 bg-[#F7F9FC] border border-[#DCE4F0] rounded-2xl p-10 text-center">
            <p
              className={`text-base font-semibold text-[#092C55] ${
                isUrdu ? 'font-urdu' : 'font-latin'
              }`}
            >
              {isUrdu ? 'اس تلاش کے مطابق کوئی سروس نہیں ملی۔' : 'No matching service found.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onCategoryChange('all');
              }}
              className={`mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#1256A5] hover:bg-[#092C55] rounded-lg transition-colors cursor-pointer ${
                isUrdu ? 'font-urdu' : 'font-latin'
              }`}
            >
              {isUrdu ? 'تمام سہولیات دکھائیں' : 'Show All Services'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredServices.map((service) => {
              const isSelected = service.id === selectedServiceId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`text-start p-5 rounded-xl border transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5] ${
                    isSelected
                      ? 'bg-[#EEF4FC] border-[#1256A5]'
                      : 'bg-[#F7F9FC] border-[#DCE4F0] hover:bg-white hover:border-[#1256A5]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#4B627D]">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-latin font-semibold text-[#1256A5] tabular-nums shrink-0">
                          {service.index}.
                        </span>
                        <span className={`truncate ${isUrdu ? 'font-urdu' : 'font-latin'}`}>
                          {isUrdu ? service.categoryLabelUr : service.categoryLabelEn}
                        </span>
                      </div>
                      <span className={`text-[#4B627D] whitespace-nowrap shrink-0 ${isUrdu ? 'font-urdu' : 'font-latin'}`}>
                        {isUrdu ? service.unitUr : service.unitEn}
                      </span>
                    </div>

                    <h3
                      className={`mt-2.5 font-bold text-[#092C55] ${
                        isUrdu ? 'font-urdu text-lg leading-[1.9]' : 'font-latin text-base leading-snug'
                      }`}
                    >
                      {isUrdu ? service.titleUr : service.titleEn}
                    </h3>

                    <p
                      className={`mt-1.5 text-sm text-[#4B627D] ${
                        isUrdu ? 'font-urdu leading-[2]' : 'font-latin leading-relaxed'
                      }`}
                    >
                      {isUrdu ? service.descUr : service.descEn}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DCE4F0]/80 flex items-center justify-between gap-2 text-xs">
                    <span className={`text-[#4B627D] ${isUrdu ? 'font-urdu' : 'font-latin'}`}>
                      {isUrdu ? service.unitUr : service.unitEn}
                    </span>
                    <span
                      className={`font-semibold text-[#1256A5] whitespace-nowrap ${
                        isUrdu ? 'font-urdu' : 'font-latin'
                      }`}
                    >
                      {isSelected
                        ? isUrdu
                          ? 'منتخب شدہ · آرڈر فارم دیکھیں'
                          : 'Selected · Go to order'
                        : isUrdu
                        ? 'آرڈر کے لیے منتخب کریں'
                        : 'Select for order'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
