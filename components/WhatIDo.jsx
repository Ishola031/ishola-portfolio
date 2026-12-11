'use client';
import { motion } from 'framer-motion';
import {FiMonitor, FiServer, FiLayers, FiPenTool, FiArrowUpRight,} from 'react-icons/fi';
import { useServices } from '../app/hooks/usePortfolio';


const serviceIcons = {FiMonitor, FiServer, FiLayers, FiPenTool,};

export default function WhatIDo() {
  const {data: services = [], isLoading, isError,} = useServices();

  return (
    <section id="services" className="relative overflow-hidden bg-[#090D0B] px-5 py-16 md:px-10 md:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-8 flex items-center gap-4">
              <span className="text-sm font-medium tracking-[0.2em] text-[#01bb88]">
                02
              </span>

              <span className="h-px w-10 bg-[#01bb88]/50" />
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-gray-500">
                What I Do
              </span>
            </motion.div>

            <motion.h2 initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              I build. I design. I create{' '}
              <span className="text-[#01bb88]">experiences.</span>
            </motion.h2>
          </div>

          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-md text-base leading-8 text-gray-500"
          >
            Combining technology and creativity to build functional
            digital products and compelling visual experiences.
          </motion.p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div key={item}
                className="min-h-[390px] animate-pulse rounded-2xl border border-white/[0.08] bg-[#0E1511] p-7 md:p-9"
              >
                <div className="mb-12 flex justify-between">
                  <div className="h-4 w-8 rounded bg-white/10" />
                  <div className="h-14 w-14 rounded-xl bg-white/10" />
                </div>

                <div className="mb-5 h-7 w-2/3 rounded bg-white/10" />
                <div className="mb-2 h-3 w-full rounded bg-white/10" />
                <div className="mb-2 h-3 w-5/6 rounded bg-white/10" />
                <div className="h-3 w-2/3 rounded bg-white/10" />

                <div className="mt-12 border-t border-white/[0.08] pt-7">
                  <div className="mb-5 h-3 w-24 rounded bg-white/10" />
                  <div className="flex gap-2">
                    <div className="h-8 w-20 rounded-full bg-white/10" />
                    <div className="h-8 w-24 rounded-full bg-white/10" />
                    <div className="h-8 w-16 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && !isLoading && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.05] p-8 text-center">
            <p className="text-sm text-gray-400">
              Unable to load services at the moment. Please try again later.
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && services.length === 0 && (
          <div className="rounded-2xl border border-white/[0.08] bg-[#0E1511] p-10 text-center">
            <p className="text-gray-400">
              Services will be available soon.
            </p>
          </div>
        )}

        {/* Service Cards */}
        {!isLoading && !isError && services.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon] || FiLayers;

              const label =
                service.title.toLowerCase().includes('graphic')
                  ? 'Design Expertise'
                  : 'Technologies';

              return (
                <motion.article key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.6,
                    delay: (index % 2) * 0.12,
                  }}
                  whileHover={{ y: -7 }}
                  className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E1511] p-7 transition-all duration-500 hover:border-[#01bb88]/40 md:p-9"
                >
                  {/* Background Decoration */}
                  <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-[#01bb88]/[0.04] blur-3xl transition-all duration-500 group-hover:bg-[#01bb88]/[0.12]" />

                  {/* Number and Icon */}
                  <div className="relative mb-12 flex items-center justify-between">
                    <span className="text-sm tracking-[0.2em] text-gray-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-500 group-hover:border-[#01bb88]/30 group-hover:bg-[#01bb88]/10">
                      <Icon className="text-2xl text-[#01bb88]" />
                    </div>
                  </div>

                  {/* Service Details */}
                  <div className="relative flex-1">
                    <h3 className="mb-5 text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#01bb88] md:text-3xl">
                      {service.title}
                    </h3>

                    <p className="max-w-xl text-sm leading-8 text-gray-500 transition-colors duration-300 group-hover:text-gray-400 md:text-base">
                      {service.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="relative mt-9 border-t border-white/[0.08] pt-7">
                    <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
                      {label}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {(service.technologies || []).map((technology) => (
                        <span
                          key={technology.id}
                          className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs text-gray-400 transition-all duration-300 group-hover:border-[#01bb88]/20 group-hover:text-gray-300"
                        >
                          {technology.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Bottom Note */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="max-w-lg text-sm leading-7 text-gray-500">
            Whether it's a web application or a visual design,
            I enjoy turning creative ideas into meaningful results.
          </p>

          <a href="#projects"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#01bb88]"
          >
            Explore my projects
            <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
