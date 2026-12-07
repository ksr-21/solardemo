import { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faqs';

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const items =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === selectedCategory);

  return (
    <div>
      <section className="bg-[#F8F7F2] border-b border-[#202720]/10 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Frequently Asked Questions', path: '/faq' },
            ]}
          />
          <p className="text-xs font-medium text-[#C6A15B] mb-3">Knowledge Support</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-tight text-[#202720] max-w-3xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#525B52] max-w-2xl">
            Direct, transparent answers covering solar installation costs, on-grid vs. off-grid systems, panel lifespan, maintenance, PM Surya Ghar subsidies, electricity bill savings, and warranties.
          </p>

          <div
            role="group"
            aria-label="Filter FAQs by category"
            className="mt-8 inline-flex flex-wrap items-center gap-1 bg-white border border-[#202720]/12 p-1"
          >
            {['All', ...FAQ_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#525B52] hover:text-[#202720]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <FaqAccordion items={items} />
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
