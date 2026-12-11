import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MessageSquare, Plus, Minus } from 'lucide-react';
import { ABOUT_DATA } from '../../data/aboutData';
import { BRAND } from '../../data/content';

export default function AboutFAQ({ onOpenPlanner }) {
  const { faq } = ABOUT_DATA;
  const [openId, setOpenId] = useState(faq.items[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappInquiryUrl = `https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
    "Hello Yellow Springs! I have a question about planning an event in the UAE."
  )}`;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="about-faq"
      aria-labelledby="faq-heading"
      className="relative bg-[#F5F0E6] text-[#382B25] py-8 sm:py-10 px-6 sm:px-10 lg:px-14 border-t border-[#382B25]/15 overflow-hidden"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.28em] text-[#382B25]/60 font-semibold uppercase block mb-2">
              {faq.sectionNum} // {faq.sectionLabel}
            </span>
            <h2
              id="faq-heading"
              className="font-editorial text-3xl sm:text-4xl font-light leading-tight text-[#382B25]"
            >
              <span>{faq.headlineLine1} </span>
              <span className="font-editorial italic font-normal text-[#382B25]/90">
                {faq.headlineEmphasized}
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#382B25]/75 font-light leading-relaxed max-w-md">
            {faq.subhead}
          </p>
        </div>

        {/* Clean Accordion List */}
        <div className="divide-y divide-[#382B25]/15 border-t border-b border-[#382B25]/15">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div key={item.id} className="group">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span
                      className={`font-mono text-xs shrink-0 transition-colors ${isOpen ? 'text-[#382B25] font-semibold' : 'text-[#382B25]/45'
                        }`}
                    >
                      {item.num}
                    </span>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#826958] mr-2.5">
                        {item.category}
                      </span>
                      <h3
                        className={`font-editorial text-base sm:text-lg md:text-xl leading-snug inline transition-colors ${isOpen ? 'text-[#382B25]' : 'text-[#382B25]/85 group-hover:text-[#382B25]'
                          }`}
                      >
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`w-7 h-7 shrink-0 flex items-center justify-center border transition-colors ${isOpen
                        ? 'bg-[#382B25] text-[#F5F0E6] border-[#382B25]'
                        : 'border-[#382B25]/20 text-[#382B25]/70 group-hover:border-[#382B25]/50'
                      }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-7 sm:pl-8 pb-4 pr-4 sm:pr-10">
                        <p className="text-sm sm:text-base text-[#382B25]/80 font-light leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Compact Inline Help Bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:px-6 bg-[#FAF7F0] border border-[#382B25]/15">
          <p className="text-sm text-[#382B25]/80 font-light">
            Still have a question about venue feasibility, timelines, or custom production?
          </p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenPlanner && (
              <button
                type="button"
                onClick={onOpenPlanner}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#382B25] text-[#F5F0E6] text-xs font-mono tracking-wider uppercase hover:bg-[#251C17] transition-colors cursor-pointer"
              >
                <span>Start Planning</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#382B25]/25 text-[#382B25] text-xs font-mono tracking-wider uppercase hover:bg-[#382B25]/5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
