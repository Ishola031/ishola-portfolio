
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

import {
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiCode,
  FiShoppingBag,
  FiPenTool,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';

import { useProjects } from '../hooks/usePortfolio';

const PAGE_SIZE = 6;

const filters = [
  { label: 'All Works', value: 'all' },
  { label: 'Web Development', value: 'web-development' },
  { label: 'Graphic Design', value: 'graphic-design' },
];

const categoryIcons = {
  'web-development': FiCode,
  'graphic-design': FiPenTool,
};

const typeLabels = {
  'client-project': 'Client Project',
  'personal-project': 'Personal Project',
};

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [page, setPage] = useState(1);

  const queryParams = {
    page,
    page_size: PAGE_SIZE,
    ...(activeFilter !== 'all' && {
      category: activeFilter,
    }),
  };

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
  } = useProjects(queryParams);

  const projects = data?.results || [];
  const totalProjects = data?.count || 0;
  const hasNextPage = Boolean(data?.next);
  const hasPreviousPage = Boolean(data?.previous);

  const totalPages = Math.max(
    1,
    Math.ceil(totalProjects / PAGE_SIZE)
  );

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setPage(1);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090D0B] px-5 py-16 text-white sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <Link
            href="/#projects"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[#858d88] transition-colors hover:text-[#01bb88]"
          >
            <FiChevronLeft size={17} />
            Back to homepage
          </Link>

          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#01bb88]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#01bb88]">
              Portfolio / All Projects
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                All my
                <span className="text-[#01bb88]"> work.</span>
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#858d88] sm:text-base">
                Explore all my projects, experiments and creative work.
                Each project represents an opportunity to learn,
                create and solve problems.
              </p>
            </div>

            {!isLoading && !isError && (
              <p className="text-sm text-[#858d88]">
                <span className="text-2xl font-semibold text-white">
                  {String(totalProjects).padStart(2, '0')}
                </span>{' '}
                Projects showcased
              </p>
            )}
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mb-10 flex flex-wrap gap-2 border-b border-white/10 pb-6">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => handleFilterChange(filter.value)}
              className={`rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 sm:text-sm ${
                activeFilter === filter.value
                  ? 'border-[#01bb88] bg-[#01bb88] text-[#07110d]'
                  : 'border-white/10 bg-transparent text-[#858d88] hover:border-[#01bb88]/50 hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="mb-5 aspect-[16/10] rounded-2xl bg-[#111915]" />
                <div className="mb-4 h-4 w-1/3 rounded bg-[#111915]" />
                <div className="mb-3 h-7 w-2/3 rounded bg-[#111915]" />
                <div className="h-4 w-full rounded bg-[#111915]" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <p className="font-semibold text-red-400">
              Unable to load projects.
            </p>

            <p className="mt-2 text-sm text-[#858d88]">
              {error?.message ||
                'Something went wrong. Please try again later.'}
            </p>
          </div>
        )}

        {/* Projects */}
        {!isLoading && !isError && (
          <>
            {projects.length > 0 ? (
              <>
                <motion.div
                  layout
                  className="grid grid-cols-1 gap-7 md:grid-cols-2"
                >
                  <AnimatePresence mode="popLayout">
                    {projects.map((project, index) => {
                      const Icon =
                        categoryIcons[project.category] ||
                        FiShoppingBag;

                      const technologies = project.technologies || [];

                      const projectNumber =
                        (page - 1) * PAGE_SIZE + index + 1;

                      return (
                        <motion.article
                          layout
                          key={project.id || project.slug}
                          initial={{ opacity: 0, y: 25 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 15 }}
                          transition={{ duration: 0.35 }}
                          className="group"
                        >
                          {/* Project image */}
                          <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111915]">

                            {/* Image fallback */}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#01bb88]/20 bg-[#01bb88]/10 text-3xl text-[#01bb88]">
                                  <Icon />
                                </div>

                                <p className="text-sm font-semibold tracking-wide text-white/70">
                                  {project.title}
                                </p>

                                <p className="mt-2 text-xs text-white/30">
                                  Project preview
                                </p>
                              </div>
                            </div>

                            {/* Project image */}
                            {project.cover_image && (
                              <img
                                src={project.cover_image}
                                alt={`${project.title} preview`}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                onError={(event) => {
                                  event.currentTarget.style.display = 'none';
                                }}
                              />
                            )}

                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D0B]/60 via-transparent to-transparent" />

                            <div className="absolute left-5 top-5">
                              <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-md">
                                {project.status || 'Published'}
                              </span>
                            </div>

                            <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#01bb88] text-[#07110d] transition-transform duration-300 group-hover:rotate-45">
                              <FiArrowUpRight size={21} />
                            </div>
                          </div>

                          {/* Category */}
                          <div className="flex items-center gap-3 text-xs text-[#01bb88]">
                            <span>
                              {String(projectNumber).padStart(2, '0')}
                            </span>

                            <span className="h-px w-6 bg-[#01bb88]/40" />

                            <span className="text-[#858d88]">
                              {project.category === 'web-development'
                                ? 'Web Development'
                                : 'Graphic Design'}
                            </span>

                            <span className="text-[#858d88]">·</span>

                            <span className="text-[#858d88]">
                              {typeLabels[project.type] || project.type}
                            </span>
                          </div>

                          {/* Project information */}
                          <div className="mt-3 flex items-start justify-between gap-4">
                            <h2 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-[#01bb88]">
                              {project.title}
                            </h2>

                            <div className="flex shrink-0 gap-3 pt-1">
                              {project.github_url && (
                                <a
                                  href={project.github_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={`${project.title} GitHub`}
                                  className="text-[#858d88] transition-colors hover:text-[#01bb88]"
                                >
                                  <FiGithub size={19} />
                                </a>
                              )}

                              {project.live_url && (
                                <a
                                  href={project.live_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={`${project.title} live project`}
                                  className="text-[#858d88] transition-colors hover:text-[#01bb88]"
                                >
                                  <FiExternalLink size={19} />
                                </a>
                              )}
                            </div>
                          </div>

                          <p className="mt-3 max-w-xl text-sm leading-7 text-[#858d88]">
                            {project.short_description || project.description}
                          </p>

                          {/* Technologies */}
                          <div className="mt-5 flex flex-wrap gap-2">
                            {technologies.map((tech) => (
                              <span
                                key={tech.id || tech.name}
                                className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[10px] text-[#a4ada7] sm:text-xs"
                              >
                                {tech.name}
                              </span>
                            ))}
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>

                {/* Pagination */}
                <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
                  <p className="text-sm text-[#858d88]">
                    Showing{' '}
                    <span className="font-semibold text-white">
                      {(page - 1) * PAGE_SIZE + 1}
                    </span>
                    {' - '}
                    <span className="font-semibold text-white">
                      {Math.min(page * PAGE_SIZE, totalProjects)}
                    </span>
                    {' of '}
                    <span className="font-semibold text-white">
                      {totalProjects}
                    </span>{' '}
                    projects
                  </p>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setPage((current) => current - 1)}
                      disabled={!hasPreviousPage || isFetching}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition-all hover:border-[#01bb88] hover:text-[#01bb88] disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Previous page"
                    >
                      <FiChevronLeft size={20} />
                    </button>

                    <span className="min-w-20 text-center text-sm text-[#858d88]">
                      Page{' '}
                      <span className="font-semibold text-white">
                        {page}
                      </span>
                      {' / '}
                      {totalPages}
                    </span>

                    <button
                      onClick={() => setPage((current) => current + 1)}
                      disabled={!hasNextPage || isFetching}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition-all hover:border-[#01bb88] hover:text-[#01bb88] disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Next page"
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-16 text-center">
                <FiCode className="mx-auto mb-4 text-3xl text-[#01bb88]" />

                <h2 className="text-xl font-semibold">
                  No projects found
                </h2>

                <p className="mt-2 text-sm text-[#858d88]">
                  There are currently no projects in this category.
                </p>
              </div>
            )}
          </>
        )}

        {/* Footer */}
        <div className="mt-20 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-[#858d88]">
            Have an interesting project in mind?
          </p>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-3 text-sm font-semibold text-[#01bb88] transition-all hover:gap-5"
          >
            Let's work together
            <FiArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </main>
  );
}
