
'use client';

import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiCode,
  FiPenTool,
  FiLayers,
  FiFigma,
  FiMonitor,
} from 'react-icons/fi';

const technologies = [
  'React',
  'Next.js',
  'TypeScript',
  'Python',
  'Django',
  'Photoshop',
  'Illustrator',
];

const codeLines = [
  { number: '01', content: 'const developer = {', color: 'text-purple-400' },
  { number: '02', content: "  name: 'Ishola',", color: 'text-green-400' },
  { number: '03', content: "  role: 'Full-Stack Developer',", color: 'text-green-400' },
  { number: '04', content: "  creative: true,", color: 'text-orange-300' },
  { number: '05', content: "  design: 'Graphic Design',", color: 'text-green-400' },
  { number: '06', content: '  build: () => ideas.create(),', color: 'text-blue-300' },
  { number: '07', content: '};', color: 'text-purple-400' },
];

function CreativeWorkspace() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">

      {/* Background decorative circles */}
      <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#01bb88]/10" />
      <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#01bb88]/10" />

      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#01bb88]/10 blur-[100px]" />

      {/* Main code editor */}
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-[88%] overflow-hidden rounded-2xl border border-white/10 bg-[#111713] shadow-2xl shadow-black/50"
      >
        {/* Editor header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#151d18] px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6259]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd44]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00ca75]" />
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <FiCode className="text-[#01bb88]" />
            developer.js
          </div>

          <span className="text-xs text-gray-600">JS</span>
        </div>

        {/* Code */}
        <div className="space-y-3 px-5 py-7 font-mono text-[11px] sm:px-7 sm:text-sm">
          {codeLines.map((line, index) => (
            <motion.div
              key={line.number}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.12 }}
              className="flex gap-6"
            >
              <span className="select-none text-gray-600">
                {line.number}
              </span>

              <span className={line.color}>
                {line.content}
              </span>
            </motion.div>
          ))}

          <div className="flex gap-6">
            <span className="text-gray-600">08</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="h-4 w-1.5 bg-[#01bb88]"
            />
          </div>
        </div>

        {/* Editor footer */}
        <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-3 text-[10px] text-gray-500">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#01bb88]" />
            Ready to build
          </span>
          <span>JavaScript · UTF-8</span>
        </div>
      </motion.div>

      {/* Graphic design canvas */}
      <motion.div
        initial={{ opacity: 0, x: 35, rotate: 8 }}
        animate={{ opacity: 1, x: 0, rotate: 5 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="absolute -right-1 top-[36%] z-20 w-[49%] rounded-xl border border-white/10 bg-[#171b20] p-2 shadow-2xl shadow-black/50 sm:-right-3"
      >
        {/* Canvas header */}
        <div className="flex items-center justify-between px-2 py-2">
          <span className="flex items-center gap-2 text-[9px] text-gray-400">
            <FiPenTool className="text-[#01bb88]" />
            design-artboard
          </span>
          <FiLayers size={12} className="text-gray-500" />
        </div>

        {/* Poster design */}
        <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e6dc] p-4 sm:p-5">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#01bb88]" />

          <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full border-[18px] border-[#151b19]" />

          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-[#171b20]">
                Creative studio / 001
              </p>

              <h3 className="mt-8 text-[clamp(1.6rem,4vw,2.7rem)] font-black leading-[0.85] tracking-tighter text-[#171b20]">
                THINK
                <br />
                <span className="text-[#01bb88]">BEYOND</span>
                <br />
                LIMITS.
              </h3>
            </div>

            <div className="flex items-end justify-between">
              <p className="max-w-[100px] text-[8px] font-medium leading-4 text-[#171b20]">
                IDEAS INTO VISUAL EXPERIENCES.
              </p>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171b20] text-[#01bb88]">
                <FiArrowUpRight size={17} />
              </div>
            </div>
          </div>
        </div>

        {/* Design controls */}
        <div className="flex items-center justify-between px-2 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#01bb88]" />
            <span className="h-3 w-3 rounded-full bg-[#171b20]" />
            <span className="h-3 w-3 rounded-full bg-[#e8e6dc]" />
            <span className="h-3 w-3 rounded-full bg-[#ef8b57]" />
          </div>
          <span className="text-[9px] text-gray-500">1080 × 1350</span>
        </div>
      </motion.div>

      {/* Floating design tools card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="absolute -bottom-10 left-[4%] z-30 rounded-xl border border-white/10 bg-[#151c17] p-4 shadow-xl"
      >
        <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-gray-500">
          Creative toolkit
        </p>

        <div className="flex items-center gap-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#01bb88]/10 text-[#01bb88]">
            <FiFigma size={19} />
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400">
            <FiPenTool size={19} />
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
            <FiMonitor size={19} />
          </div>
        </div>
      </motion.div>

      {/* Floating code status */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-2 -top-9 z-30 rounded-xl border border-white/10 bg-[#151c17] px-4 py-3 shadow-xl sm:right-0"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#01bb88]" />
          <span className="text-xs font-medium text-gray-300">
            Design meets code
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#090d0b] px-6 pb-8 pt-30 text-white sm:px-10 lg:px-16"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute right-0 top-0 h-125 w-125 rounded-full bg-[#01bb88]/4 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-20 lg:grid-cols-[1fr_1fr]">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Availability */}
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/3 px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#01bb88] opacity-50" />
                <span className="relative h-2 w-2 rounded-full bg-[#01bb88]" />
              </span>

              <span className="text-xs font-medium tracking-wide text-gray-300">
                Open to opportunities
              </span>
            </div>

            {/* Intro */}
            <p className="mb-5 text-sm font-medium tracking-wide text-[#01bb88]">
              Software Developer & Graphic Designer
            </p>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-[68px]">
              I design.
              <br />
              I develop.
              <br />
              <span className="text-[#01bb88]">
                I create impact.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              I'm a Full-Stack Developer and Graphic Designer with 2 years of experience 
              building modern, responsive web applications and creative digital experiences. 
              I enjoy solving problems, learning new technologies, and turning ideas into reality through code and design.
            </p>

            {/* Actions */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-[#01bb88] px-7 py-4 text-sm font-semibold text-[#07130e] transition-all duration-300 hover:bg-[#00d99c] hover:shadow-[0_0_30px_rgba(1,187,136,0.18)]"
              >
                Explore my work
                <FiArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#01bb88]/50 hover:text-[#01bb88]"
              >
                Let's talk
                <FiArrowUpRight size={18} />
              </a>
            </div>

            {/* Social links */}
            <div className="mt-12 flex items-center gap-5">
              <span className="text-xs uppercase tracking-[0.2em] text-gray-600">
                Find me on
              </span>

              <span className="h-px w-8 bg-white/15" />

              <a
                href="https://github.com/Ishola031"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-400 transition-colors hover:text-[#01bb88]"
              >
                <FiGithub size={20} />
              </a>

              {/* <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 transition-colors hover:text-[#01bb88]"
              >
                <FiLinkedin size={20} />
              </a> */}
            </div>
          </motion.div>

          {/* Right creative workspace */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="px-2 py-12 sm:px-5 lg:py-20"
          >
            <CreativeWorkspace />
          </motion.div>
        </div>

        {/* Technology strip */}
        {/* <div className="mt-32 border-t border-white/8 pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Tools of my craft
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="text-sm font-medium text-gray-400 transition-colors hover:text-[#01bb88]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
