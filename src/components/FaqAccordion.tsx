import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export interface AccordionEntry {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({ items }: { items: AccordionEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#202720]/10 border-t border-b border-[#202720]/10">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${item.id || index}`;
        return (
          <div key={item.id || item.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full flex items-start justify-between gap-6 text-left group cursor-pointer"
            >
              <div>
                {item.category && (
                  <span className="block text-xs text-[#C6A15B] font-medium mb-1">
                    {item.category}
                  </span>
                )}
                <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-medium text-[#202720] group-hover:text-[#14532D] transition-colors">
                  {item.question}
                </span>
              </div>
              <span
                className="mt-1 shrink-0 w-7 h-7 flex items-center justify-center border border-[#202720]/15 text-[#14532D] group-hover:border-[#14532D] transition-colors"
                aria-hidden="true"
              >
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div id={panelId} className="pt-3.5 pr-10 text-sm sm:text-[15px] leading-relaxed text-[#525B52]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
