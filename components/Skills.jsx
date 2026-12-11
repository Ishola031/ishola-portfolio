'use client';
import { motion } from 'framer-motion';
import {FaReact, FaHtml5, FaCss3Alt, FaJs, FaPython, FaGitAlt, FaGithub, FaFigma, FaNodeJs, FaDatabase, FaPenNib,} from 'react-icons/fa';
import {SiNextdotjs, SiTailwindcss, SiTypescript, SiDjango, SiPostgresql, SiRedis, SiPostman,} from 'react-icons/si';
import { useSkills } from '../app/hooks/usePortfolio';

// Match the icon names returned by your Django API.
const skillIcons = {
  FaReact, FaHtml5, FaCss3Alt, FaJs, FaPython, FaGitAlt, FaGithub, FaFigma, FaNodeJs, FaDatabase,
  FaPenNib, SiNextdotjs, SiTailwindcss, SiTypescript, SiDjango, SiPostgresql,
  SiRedis, SiPostman,
};

function SkillMarquee({ technologies }) {
  const middle = Math.ceil(technologies.length / 2);
  const firstRow = technologies.slice(0, middle);
  const secondRow = technologies.slice(middle);

  const renderSkills = (skills, rowName) => {
    if (!skills.length) return null;

    // Duplicate the list to create a seamless infinite marquee.
    const duplicated = [...skills, ...skills];

    return (
      <div className="overflow-hidden">
        <motion.div className="flex w-max gap-4" animate={{ x: ['0%', '-50%'] }} transition={{
            duration: 35,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {duplicated.map((tech, index) => {
            const TechIcon = skillIcons[tech.icon] || FaDatabase;

            return (
              <div key={`${rowName}-${tech.id}-${index}`} className="flex shrink-0 items-center gap-3 rounded-xl border border-white/[0.08] bg-[#111915] px-6 py-5 transition-all duration-300 hover:border-[#01bb88]/50 hover:bg-[#01bb88]/10">
                <TechIcon className="text-2xl text-[#01bb88]" />
                <span className="whitespace-nowrap text-sm font-medium text-[#c0c8c2]">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    );
  };

  return (
    <div className="relative mt-12 space-y-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#090D0B] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#090D0B] to-transparent sm:w-28" />

      {renderSkills(firstRow, 'first')}
      {renderSkills(secondRow, 'second')}
    </div>
  );
}

export default function Skills() {
  const {data: technologies = [], isLoading, isError,} = useSkills();

  return (
    <section id="skills" className="relative overflow-hidden bg-[#090D0B] px-5 py-24 text-white sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#01bb88]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#01bb88]">
              04 / My Expertise
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Technologies I
                <span className="text-[#01bb88]"> work with.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#858d88] sm:text-base">
                A collection of technologies and tools I use to build
                modern applications, develop backend systems and create
                engaging digital experiences.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#01bb88]" />

              <span className="text-xs uppercase tracking-widest text-[#858d88]">
                Always learning
              </span>
            </div>
          </div>
        </motion.div>

        {/* Skills loading state */}
        {isLoading && (
          <div className="mt-12 space-y-4">
            {[1, 2].map((row) => (
              <div key={row} className="flex gap-4 overflow-hidden">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="h-[68px] w-40 shrink-0 animate-pulse rounded-xl border border-white/[0.08] bg-[#111915]"/>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {isError && (
          <p className="mt-12 text-sm text-red-400">
            Unable to load technologies. Please try again later.
          </p>
        )}

        {/* Empty state */}
        {!isLoading && !isError && technologies.length === 0 && (
          <p className="mt-12 text-sm text-[#858d88]">
            No technologies available at the moment.
          </p>
        )}

        {/* Dynamic skills */}
        {!isLoading && !isError && technologies.length > 0 && (
          <SkillMarquee technologies={technologies} />
        )}

        {/* Bottom note */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} 
          className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-[#858d88]">
            Technology keeps evolving. So do I.
          </p>

          <span className="text-xs uppercase tracking-widest text-[#01bb88]">
            Learn · Build · Improve
          </span>
        </motion.div>
      </div>
    </section>
  );
}
