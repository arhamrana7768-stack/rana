/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CapabilitiesShowcase } from './components/CapabilitiesShowcase';
import { ContactFooter } from './components/ContactFooter';
import { Header, type Language } from './components/Header';
import { Hero } from './components/Hero';
import { OrderCalculatorForm } from './components/OrderCalculatorForm';
import { ServicesCatalog } from './components/ServicesCatalog';
import { SERVICES, type ServiceCategory, type StudioService } from './data/services';

export default function App() {
  const [lang, setLang] = useState<Language>('ur');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<StudioService>(SERVICES[0]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleSelectCategoryFromShowcase(category: ServiceCategory) {
    setActiveCategory(category);
    setSearchQuery('');
    scrollToSection('services');
  }

  function handleSelectServiceFromCatalog(service: StudioService) {
    setSelectedService(service);
    scrollToSection('order');
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0F243D]">
      <Header lang={lang} onOrderClick={() => scrollToSection('order')} />

      <main className="flex-1">
        <Hero
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'ur' ? 'en' : 'ur'))}
          onOrderClick={() => scrollToSection('order')}
        />

        <CapabilitiesShowcase
          lang={lang}
          onSelectCategory={handleSelectCategoryFromShowcase}
        />

        <ServicesCatalog
          lang={lang}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedServiceId={selectedService.id}
          onSelectService={handleSelectServiceFromCatalog}
        />

        <OrderCalculatorForm
          lang={lang}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <ContactFooter lang={lang} />
    </div>
  );
}
