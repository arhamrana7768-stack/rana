import { STUDIO_INFO } from '../data/services';

export type Language = 'ur' | 'en';

interface HeaderProps {
  lang: Language;
  onOrderClick: () => void;
}

export function Header({ lang, onOrderClick }: HeaderProps) {
  const navItems =
    lang === 'ur'
      ? [
          { href: '#home', label: 'ہوم' },
          { href: '#services', label: 'سہولیات' },
          { href: '#order', label: 'آن لائن آرڈر' },
          { href: '#contact', label: 'رابطہ' },
        ]
      : [
          { href: '#home', label: 'Home' },
          { href: '#services', label: 'Services' },
          { href: '#order', label: 'Order' },
          { href: '#contact', label: 'Contact' },
        ];

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#DCE4F0]">
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        <a
          href="#home"
          className={`text-base sm:text-lg font-bold tracking-tight text-[#092C55] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5] rounded-sm ${
            lang === 'ur' ? 'font-urdu' : 'font-latin'
          }`}
        >
          {lang === 'ur' ? STUDIO_INFO.brandShortUr : STUDIO_INFO.brandShortEn}
        </a>

        <nav
          aria-label={lang === 'ur' ? 'بنیادی مینو' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B627D]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`py-1 hover:text-[#092C55] hover:underline underline-offset-4 decoration-[#1256A5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5] rounded-sm ${
                lang === 'ur' ? 'font-urdu text-[15px]' : 'font-latin'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOrderClick}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1256A5] hover:bg-[#092C55] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5] ${
              lang === 'ur' ? 'font-urdu' : 'font-latin'
            }`}
          >
            {lang === 'ur' ? 'آرڈر کریں' : 'Order Now'}
          </button>
        </div>
      </div>
    </header>
  );
}
