
'use client';

import { motion } from 'framer-motion';
import {
  FiPenTool,
  FiCode,
  FiTarget,
  FiArrowUpRight,
} from 'react-icons/fi';

const journey = [
  {
    number: '01',
    period: '2020 – 2022',
    title: 'Graphic Designer, YUSCO PUBLICITY',
    description:
      'Created visual designs and brand materials for different clients, bringing ideas to life through creative and engaging graphics.',
    icon: FiPenTool,
    tags: ['Graphic Design', 'Adobe Photoshop', 'Brand Identity', 'Flyers'],
  },
  {
    number: '02',
    period: '2023 – 2025',
    title: 'Web Developer, SOLUTECHCITY',
    description:
      'Built responsive and interactive websites using HTML, CSS and JavaScript. Collaborated on turning design concepts into functional web experiences while improving website performance and user engagement.',
    icon: FiCode,
    tags: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
  },
  {
    number: '03',
    period: 'Present',
    title: 'The Journey Continues',
    subtitle: 'Still learning. Still building.',
    description:
      'Today, I continue developing my skills as a software developer and graphic designer. My focus is on building useful full-stack applications, improving my engineering approach and turning ambitious ideas into meaningful digital products.',
    icon: FiTarget,
    tags: ['Full-Stack Development', 'Backend Systems', 'Design'],
  },
];

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-[#090D0B] px-5 py-16 text-white sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#01bb88]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#01bb88]">
              05 / My Journey
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Every step
              <br />
              <span className="text-[#01bb88]">
                shaped who I am.
              </span>
            </h2>

            <p className="max-w-lg text-sm leading-7 text-[#858d88] sm:text-base">
              From graphic design to web development, every experience
              has helped shape my skills, creativity and approach to
              building meaningful digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Experience timeline */}
        <div className="relative">

          {/* Timeline background */}
          <div className="absolute bottom-10 left-4.75 top-5 w-px bg-white/10 sm:left-6.75" />

          {/* Animated timeline */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="absolute left-4.75 top-5 w-px bg-[#01bb88] sm:left-6.75"
          />

          <div className="space-y-14">
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -35 : 35,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1,
                  }}
                  className="relative grid grid-cols-[40px_1fr] gap-5 sm:grid-cols-[56px_1fr] sm:gap-8"
                >
                  {/* Timeline icon */}
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#01bb88]/40 bg-[#090D0B] text-[#01bb88] shadow-[0_0_20px_rgba(1,187,136,0.12)] sm:h-14 sm:w-14">
                    <Icon size={20} />
                  </div>

                  {/* Experience card */}
                  <div className="group rounded-2xl border border-white/[0.07] bg-[#0d130f] p-6 transition-all duration-500 hover:border-[#01bb88]/40 hover:bg-[#101a14] sm:p-8">

                    {/* Period */}
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                      <span className="text-xs font-semibold tracking-widest text-[#01bb88]">
                        {item.number}
                      </span>

                      <span className="h-px w-6 bg-white/20" />

                      <span className="text-xs uppercase tracking-wider text-[#858d88]">
                        {item.period}
                      </span>

                      {index === 2 && (
                        <span className="rounded-full border border-[#01bb88]/20 bg-[#01bb88]/10 px-3 py-1 text-[10px] font-medium text-[#01bb88]">
                          Ongoing
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="max-w-xl text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                          {item.title}
                        </h3>

                        {item.subtitle && (
                          <p className="mt-2 text-sm font-medium text-[#01bb88]">
                            {item.subtitle}
                          </p>
                        )}
                      </div>

                      <FiArrowUpRight
                        size={21}
                        className="shrink-0 text-[#01bb88] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>

                    {/* Description */}
                    <p className="mt-4 max-w-3xl text-sm leading-8 text-[#858d88]">
                      {item.description}
                    </p>

                    {/* Skills */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-[10px] text-[#aab3ac] sm:text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 rounded-2xl border border-[#01bb88]/20 bg-[#01bb88]/[0.04] p-8 text-center sm:p-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#01bb88]">
            What's next?
          </span>

          <h3 className="mx-auto mt-5 max-w-2xl text-2xl font-semibold leading-relaxed sm:text-4xl">
            The journey isn't over.
            <span className="text-[#01bb88]">
              {' '}I'm just getting started.
            </span>
          </h3>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#858d88]">
            Every project is another opportunity to learn, create
            and become a better developer.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#01bb88] px-6 py-3 text-sm font-semibold text-[#07110d] transition-all hover:bg-[#00d99c]"
          >
            Let's connect
            <FiArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
