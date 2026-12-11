
'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  FiArrowUpRight,
  FiCode,
  FiPenTool,
  FiLayers,
} from 'react-icons/fi';

const skills = [
  {
    icon: FiCode,
    title: 'Development',
    description: 'React, Next.js, Django, Python',
  },
  {
    icon: FiPenTool,
    title: 'Graphic Design',
    description: 'Visual design, branding and creativity',
  },
  {
    icon: FiLayers,
    title: 'Focus',
    description: 'Full-stack applications and backend systems',
  },
];

function AnimatedText({ children }) {
  const textRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 85%', 'end 45%'],
  });

  const color = useTransform(
    scrollYProgress,
    [0, 1],
    ['#555e59', '#ffffff']
  );

  return (
    <motion.p
      ref={textRef}
      style={{ color }}
      className="text-base leading-8 md:text-lg md:leading-8"
    >
      {children}
    </motion.p>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#090D0B] px-5 py-20 md:px-10 md:py-30"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-center gap-4"
        >
          <span className="text-sm font-medium tracking-[0.2em] text-[#01bb88]">
            01
          </span>

          <span className="h-px w-10 bg-[#01bb88]/50" />

          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gray-500">
            About
          </span>
        </motion.div>

        {/* Main Layout */}
        <div className="grid items-start gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

          {/* Left: Heading and Content */}
          <div className="order-2 lg:order-1">

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-10 max-w-3xl"
            >
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
                I don't just explore ideas. I work to turn them into{' '}
                <span className="text-[#01bb88]">
                  digital experiences.
                </span>
              </h2>
            </motion.div>

            {/* Biography */}
            <div className="max-w-2xl space-y-7">
            {/* ['Next.js', 'Tailwind.css', 'Supabase', 'Python', 'Django', 'Redis', Celery', 'WebSockets', 'Flutterwave'] */}
              <AnimatedText>
                I'm Ishola, a Computer Science student at Kwara State Polytechnic and a passionate Full-Stack Developer who enjoys turning ideas into functional, user-friendly digital experiences.
              </AnimatedText>

              <AnimatedText>
                I specialize in building modern web applications using technologies like React, Next.js, JavaScript, Python, and Django. From crafting responsive frontend interfaces to developing robust backend systems and APIs, I enjoy working across the entire development process.
              </AnimatedText>

              <AnimatedText>
                Beyond writing code, I'm passionate about problem-solving, continuous learning, and exploring new technologies. I also have an interest in graphic design, which allows me to combine creativity with technical skills to build products that are both functional and visually appealing.
              </AnimatedText>

              <AnimatedText>
                I believe great software goes beyond just working — it should solve real problems, deliver meaningful experiences, and make a positive impact.
              </AnimatedText>

              <AnimatedText>
                I'm constantly learning, building projects, and challenging myself to become a better developer.
              </AnimatedText>
            </div>

            {/* Skills */}
            {/* <div className="mt-14 grid gap-8 border-t border-white/10 pt-9 sm:grid-cols-3">
              {skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div key={skill.title}>
                    <Icon className="mb-5 text-2xl text-[#01bb88]" />

                    <h3 className="mb-2 text-sm font-semibold text-white">
                      {skill.title}
                    </h3>

                    <p className="text-sm leading-6 text-gray-500">
                      {skill.description}
                    </p>
                  </div>
                );
              })}
            </div> */}

            {/* Explore Work */}
            <a href="#projects"
              className="group mt-10 inline-flex items-center gap-3 text-sm font-semibold text-[#01bb88] transition-colors hover:text-white"
            >
              Explore my work

              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

          </div>

          {/* Right: Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="order-1 lg:order-2"
          >
            <div className="relative mx-auto max-w-110">

              {/* Emerald Frame */}
              <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border border-[#01bb88]/30" />

              {/* Portrait Image */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111916]">
                <img
                  src="/profile.jpg"
                  alt="Portrait placeholder"
                  className="h-110 w-full object-cover object-center grayscale transition-all duration-700 hover:scale-105 hover:grayscale-0 md:h-137.5"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#090D0B]/80 via-transparent to-transparent" />

                <div className="absolute bottom-7 left-7">
                  <p className="text-2xl font-semibold text-white">
                    Ishola<span className="text-[#01bb88]">.</span>
                  </p>

                  <p className="mt-1 text-sm text-gray-300">
                    Developer & Graphic Designer
                  </p>
                </div>
              </div>

              {/* Floating Status */}
              <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-xl border border-white/10 bg-[#111916] px-5 py-4 shadow-xl">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#01bb88] opacity-50" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[#01bb88]" />
                </span>

                <span className="text-xs font-medium text-gray-300">
                  Always learning & building
                </span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
