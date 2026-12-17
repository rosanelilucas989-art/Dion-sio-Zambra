import { useState } from 'react';
import { FAQ_ITEMS } from '../data/salesContent';
import { toggleFaqItem } from '../utils/salesHelpers';

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set());

  const handleToggle = (idx: number) => {
    setOpenIndices((prev) => toggleFaqItem(prev, idx));
  };

  return (
    <section className="bg-[#0A0A0C] px-4 sm:px-6 py-[clamp(40px,5.4vw,62px)]">
      <div className="max-w-[1120px] mx-auto">
        <h2 className="m-0 font-display font-extrabold uppercase text-[clamp(1.3rem,3.1vw,1.95rem)] leading-[1.24] tracking-[-0.01em] text-center text-balance text-white">
          PREGUNTAS <span className="text-[#FF7A1A]">FRECUENTES</span>
        </h2>
        <p className="mt-2.5 mx-auto max-w-[60ch] text-center text-[#A4A8B4] text-[0.95rem]">
          Resuelve tus dudas antes de asegurar tu acceso.
        </p>

        <div className="max-w-[780px] mx-auto mt-[clamp(20px,3vw,28px)] flex flex-col gap-[9px]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.has(idx);
            return (
              <div
                key={item.question}
                className="bg-[#14151B] border border-white/[0.08] rounded-[9px] transition-colors hover:border-[#FF6B00]/35"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => handleToggle(idx)}
                  className="w-full cursor-pointer flex items-center justify-between gap-3.5 px-4 py-[14px] text-left text-[0.88rem] font-semibold text-white rounded-[9px] focus-visible:outline-2 focus-visible:outline-[#FF7A1A] focus-visible:-outline-offset-2"
                >
                  <span>{item.question}</span>
                  <span
                    className="flex-none font-display font-bold text-[1.25rem] leading-none text-[#FF7A1A]"
                    aria-hidden="true"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div id={`faq-panel-${idx}`} className="px-4 pb-4 pt-0">
                    <p className="m-0 text-[0.84rem] leading-[1.6] text-[#B6BAC6]">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
