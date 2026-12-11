
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus, FiArrowUpRight } from 'react-icons/fi';
import { useFAQs } from '../app/hooks/usePortfolio';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const {
    data: faqs = [],
    isLoading,
    isError,
  } = useFAQs();

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#090D0B] px-5 py-16 text-white sm:px-8 md:px-12 md:py-24 lg:px-20 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#01bb88]/[0.05] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 md:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

        {/* LEFT SIDE — Heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-32 lg:h-fit"
        >
          <div className="mb-5 flex items-center gap-3 md:mb-7">
            <span className="h-px w-10 bg-[#01bb88]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#01bb88]">
              07 / FAQ
            </span>
          </div>

          <h2 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Questions
            <br />
            clients often
            <br />
            <span className="text-[#01bb88]">ask.</span>
          </h2>

          <p className="mt-5 w-full max-w-none text-sm leading-7 text-[#89918C] md:mt-7 md:max-w-sm md:text-base md:leading-8">
            Straight answers about how I work, what I offer and what to expect
            when working with me. If your question isn't here, feel free to
            ask me directly.
          </p>

          <a
            href="#contact"
            className="group mt-6 inline-flex items-center gap-3 border-b border-[#01bb88] pb-2 text-sm font-medium text-[#01bb88] transition-colors hover:text-white md:mt-9"
          >
            Have another question? Let's talk

            <FiArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

        {/* RIGHT SIDE — Questions and Answers */}
        <div className="border-t border-white/[0.08]">

          {/* Loading state */}
          {isLoading && (
            <div className="divide-y divide-white/[0.08]">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-5 py-5 md:py-8"
                >
                  <div className="h-3 w-5 animate-pulse rounded bg-white/10" />
                  <div className="h-4 flex-1 animate-pulse rounded bg-white/10" />
                  <div className="h-8 w-8 animate-pulse rounded-full bg-white/10" />
                </div>
              ))}
            </div>
          )}

          {/* Error state */}
          {isError && (
            <div className="py-8">
              <p className="text-sm text-red-400">
                Unable to load frequently asked questions.
              </p>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !isError && faqs.length === 0 && (
            <div className="py-8">
              <p className="text-sm text-[#89918C]">
                No frequently asked questions available yet.
              </p>
            </div>
          )}

          {/* Dynamic FAQ list */}
          {!isLoading &&
            !isError &&
            faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="border-b border-white/[0.08]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left md:gap-5 md:py-8"
                  >
                    <div className="flex min-w-0 items-start gap-4 md:gap-5">
                      <span className="shrink-0 pt-1 text-xs text-[#626B65]">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3
                        className={`text-sm font-medium transition-colors duration-300 md:text-base ${
                          isOpen
                            ? 'text-[#01bb88]'
                            : 'text-[#D5DBD7] hover:text-white'
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'border-[#01bb88] bg-[#01bb88] text-[#06130E]'
                          : 'border-white/10 text-[#89918C]'
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus size={16} />
                      ) : (
                        <FiPlus size={16} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: 'easeInOut',
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-5 pl-8 text-sm leading-7 text-[#89918C] md:pb-8 md:pl-9 md:leading-8">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
