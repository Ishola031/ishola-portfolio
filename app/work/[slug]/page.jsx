
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiArrowDown,
  FiCheck,
  FiLock,
  FiShoppingBag,
  FiCreditCard,
  FiPackage,
  FiLayout,
  FiDatabase,
  FiShield,
  FiMenu,
  FiX,
  FiHeart,
} from 'react-icons/fi';

const sections = [
  { id: 'overview', number: '01', title: 'Overview' },
  { id: 'purpose', number: '02', title: 'Project purpose' },
  { id: 'role', number: '03', title: 'My role' },
  { id: 'objective', number: '04', title: 'Problem & objective' },
  { id: 'approach', number: '05', title: 'Design approach' },
  { id: 'implementation', number: '06', title: 'Technical implementation' },
  { id: 'technologies', number: '07', title: 'Technologies' },
  { id: 'challenges', number: '08', title: 'Challenges' },
  { id: 'solutions', number: '09', title: 'Solutions' },
  { id: 'status', number: '10', title: 'Current status' },
  { id: 'learned', number: '11', title: 'What I learned' },
  { id: 'next', number: '12', title: 'Potential next steps' },
];

const technologies = [
  ['Next.js', 'Framework'],
  ['TypeScript', 'Language'],
  ['Tailwind CSS', 'Styling'],
  ['Supabase', 'Backend'],
  ['PostgreSQL', 'Database'],
  ['Korapay API', 'Payments'],
  ['Zod', 'Validation'],
  ['Vitest', 'Testing'],
];

const features = [
  {
    icon: FiShoppingBag,
    title: 'Shopping experience',
    description:
      'Product catalogue, categories, product options, cart, coupons, wishlist and reviews.',
  },
  {
    icon: FiCreditCard,
    title: 'Payment workflows',
    description:
      'Online Korapay checkout and manual bank transfer with receipt submission and staff verification.',
  },
  {
    icon: FiPackage,
    title: 'Order management',
    description:
      'Stock reservation while orders are pending, order states and inventory administration.',
  },
  {
    icon: FiDatabase,
    title: 'Database architecture',
    description:
      'Supabase PostgreSQL, authentication, storage and row-level security policies.',
  },
  {
    icon: FiShield,
    title: 'Security',
    description:
      'Server-side payment verification, database functions and two-step staff authentication.',
  },
  {
    icon: FiLayout,
    title: 'Admin dashboard',
    description:
      'Tools for products, inventory, orders, payments, shipping, coupons and customer management.',
  },
];

const challenges = [
  {
    number: '01',
    title: 'Payments people actually use',
    description:
      'Many customers prefer bank transfers, but transfers do not automatically confirm an order payment.',
  },
  {
    number: '02',
    title: 'Never trusting the browser',
    description:
      'Prices, totals, stock quantities and payment statuses must not be controlled by values submitted from the client.',
  },
  {
    number: '03',
    title: 'Serverless upload limits',
    description:
      'Receipt and product-image uploads encountered request-size limitations when passing through serverless functions.',
  },
];

const solutions = [
  {
    number: '01',
    title: 'A manual payment workflow',
    description:
      'Customers transfer money, upload a receipt and wait for staff verification. Order states communicate payment progress.',
  },
  {
    number: '02',
    title: 'Database-level verification',
    description:
      'Price, stock and payment operations were moved into database functions that recalculate and validate important values.',
  },
  {
    number: '03',
    title: 'Direct storage uploads',
    description:
      'Receipt and product-image uploads go directly from the browser to Supabase Storage rather than passing through the server.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="mb-5 flex items-center gap-3">
        <span className="text-xs font-semibold tracking-[0.2em] text-[#01bb88]">
          {number}
        </span>
        <span className="h-px w-10 bg-[#01bb88]/40" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#929B95]">
          {eyebrow}
        </span>
      </div>

      <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#929B95] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function StorefrontPreview() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#EBDDD7] bg-[#FBF5F0] p-4 shadow-2xl shadow-black/20 sm:p-7">
      <div className="mb-5 flex items-center justify-between border-b border-[#EADDD6] pb-4">
        <div className="font-serif text-lg tracking-wide text-[#5E3D3C]">
          blush & balm<span className="text-[#C58B91]">.</span>
        </div>

        <div className="flex items-center gap-4 text-[#8D7771]">
          <FiHeart size={17} />
          <FiShoppingBag size={17} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center py-5">
          <span className="mb-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#B77B84]">
            A little care goes a long way
          </span>

          <h3 className="font-serif text-4xl leading-[1.1] text-[#553A38] sm:text-5xl">
            Love your
            <br />
            lips a little
            <br />
            <span className="italic text-[#BD858A]">more.</span>
          </h3>

          <p className="mt-4 max-w-xs text-xs leading-6 text-[#947E77]">
            Everyday lip care made for your moments of self-care.
          </p>

          <span className="mt-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-[#77504F]">
            Explore collection <FiArrowRight />
          </span>
        </div>

        <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-2xl bg-[#F0DCD6]">
          <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/50" />
          <div className="absolute -bottom-10 -left-8 h-40 w-40 rounded-full bg-[#E5C1B8]" />

          <div className="relative flex items-center gap-3">
            <div className="flex h-32 w-16 -rotate-9 flex-col items-center justify-center rounded-xl border border-[#D8B6AA] bg-[#E9BFB5] shadow-lg">
              <span className="text-[8px] font-semibold tracking-widest text-[#875B58]">
                BLUSH
              </span>
              <span className="mt-2 font-serif text-sm text-[#875B58]">
                Balm
              </span>
            </div>

            <div className="flex h-36 w-16 rotate-[8deg] flex-col items-center justify-center rounded-xl border border-[#E5C6B8] bg-[#F7E5D9] shadow-lg">
              <span className="text-[8px] font-semibold tracking-widest text-[#A0786D]">
                & BALM
              </span>
              <span className="mt-2 font-serif text-sm text-[#A0786D]">
                Glow
              </span>
            </div>
          </div>

          <span className="absolute bottom-4 right-4 text-[8px] uppercase tracking-[0.2em] text-[#966D67]">
            Illustrative preview
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#EADDD6] pt-5">
        {['Lip balms', 'Glosses', 'Lip tints'].map((item) => (
          <div
            key={item}
            className="rounded-full bg-white/70 px-2 py-3 text-center text-[9px] font-medium text-[#8D716B] sm:text-xs"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function PaymentPreview() {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#111915] p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-[#929B95]">
            Manual payment
          </p>
          <h4 className="mt-1 text-lg font-semibold text-white">
            Bank transfer
          </h4>
        </div>
        <div className="rounded-xl bg-[#01bb88]/10 p-3 text-[#01bb88]">
          <FiCreditCard size={21} />
        </div>
      </div>

      <div className="mt-7 space-y-5">
        {['Order placed', 'Receipt uploaded', 'Staff verification'].map(
          (step, index) => (
            <div key={step} className="flex items-center gap-3">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full ${
                  index < 2
                    ? 'bg-[#01bb88]/15 text-[#01bb88]'
                    : 'bg-white/10 text-[#929B95]'
                }`}
              >
                {index < 2 ? <FiCheck size={14} /> : <span className="text-xs">3</span>}
              </div>

              <span className="text-xs font-medium text-[#D5DBD7]">
                {step}
              </span>

              {index < 2 && (
                <span className="ml-auto text-[9px] font-semibold uppercase tracking-widest text-[#01bb88]">
                  Complete
                </span>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default function BeautyCommercePage() {
  const [activeSection, setActiveSection] = useState('overview');
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#090D0B] text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#090D0B]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-14">
          <Link
            href="/#projects"
            className="group flex items-center gap-2 text-xs font-medium text-[#929B95] transition hover:text-[#01bb88]"
          >
            <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
            All projects
          </Link>

          <Link
            href="/"
            className="text-xl font-bold tracking-tighter text-white"
          >
            ishola<span className="text-[#01bb88]">.</span>
          </Link>

          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#626B65] sm:block">
            Case study / 02
          </span>

          <Link
            href="/#contact"
            className="flex items-center gap-2 text-xs font-semibold text-[#01bb88] transition hover:text-white sm:hidden"
          >
            Contact <FiArrowUpRight />
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#01bb88]/[0.07] blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#01bb88]/[0.04] blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:px-14 lg:py-32">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#01bb88]/25 bg-[#01bb88]/[0.08] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#01bb88]">
                E-commerce development
              </span>

              <span className="flex items-center gap-2 text-[10px] font-semibold text-[#929B95]">
                <span className="h-2 w-2 rounded-full bg-[#C79554]" />
                In Development
              </span>
            </div>

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#929B95]">
              Personal project
            </p>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[76px]">
              Beauty
              <br />
              Commerce
              <span className="mt-2 block font-serif font-normal italic text-[#01bb88]">
                Blush & Balm.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#929B95] sm:text-lg">
              A modern e-commerce experience, starting with lip care and
              structured to grow into other beauty categories.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Next.js', 'TypeScript', 'Supabase', 'Korapay'].map(
                (technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/[0.09] bg-white/[0.03] px-4 py-2 text-[10px] font-medium text-[#B8C0BB]"
                  >
                    {technology}
                  </span>
                )
              )}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#overview"
                className="group inline-flex items-center gap-3 rounded-full bg-[#01bb88] px-6 py-4 text-xs font-semibold text-[#06130E] transition hover:bg-white"
              >
                Explore case study
                <FiArrowDown className="transition-transform group-hover:translate-y-1" />
              </a>

              <span className="text-[10px] text-[#626B65]">
                Private repository
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <StorefrontPreview />
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[245px_minmax(0,1fr)] lg:gap-20 lg:px-14 lg:py-28">
        {/* Table of contents */}
        <aside className="h-fit lg:sticky lg:top-28">
          <button
            onClick={() => setTocOpen(!tocOpen)}
            className="flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-[#111915] px-5 py-4 text-left text-xs font-semibold text-white lg:hidden"
          >
            On this page
            {tocOpen ? <FiX /> : <FiMenu />}
          </button>

          <div
            className={`${
              tocOpen ? 'block' : 'hidden'
            } mt-4 rounded-xl border border-white/[0.08] bg-[#111915] p-4 lg:mt-0 lg:block lg:border-0 lg:bg-transparent lg:p-0`}
          >
            <p className="mb-5 hidden text-[10px] font-bold uppercase tracking-[0.2em] text-[#626B65] lg:block">
              On this page
            </p>

            <nav className="space-y-1">
              {sections.map((section) => {
                const active = activeSection === section.id;

                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={() => setTocOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[11px] transition ${
                      active
                        ? 'bg-[#01bb88]/10 font-semibold text-[#01bb88]'
                        : 'text-[#929B95] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span className="text-[9px] opacity-70">
                      {section.number}
                    </span>
                    {section.title}
                  </a>
                );
              })}
            </nav>

            <div className="mt-8 hidden rounded-2xl border border-white/[0.08] bg-[#111915] p-5 lg:block">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#01bb88]">
                Have a project?
              </p>
              <p className="mt-3 text-sm leading-6 text-[#929B95]">
                Let's create something meaningful together.
              </p>
              <Link
                href="/#contact"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#01bb88] hover:text-white"
              >
                Get in touch <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </aside>

        {/* Case study sections */}
        <div className="min-w-0 space-y-24 sm:space-y-32">
          {/* 01 Overview */}
          <motion.section
            id="overview"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="01"
              eyebrow="Overview"
              title="An online beauty store designed to grow."
              description="A complete shopping experience built around a beauty brand, with the systems needed to support real commerce."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.06] bg-[#111915] p-7">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#01bb88]">
                  The concept
                </p>
                <h3 className="mt-4 font-serif text-2xl text-white">
                  Blush & Balm
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#929B95]">
                  My own e-commerce project: a storefront and admin for a
                  lip-care brand, designed so other beauty products can be
                  introduced as the business grows.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0D130F] p-7">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#01bb88]">
                  Project scope
                </p>
                <div className="mt-5 space-y-4">
                  {[
                    'Customer storefront',
                    'Shopping cart and checkout',
                    'Payment management',
                    'Administration dashboard',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="rounded-full bg-[#01bb88]/10 p-1.5 text-[#01bb88]">
                        <FiCheck size={12} />
                      </span>
                      <span className="text-xs text-[#B8C0BB]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          {/* 02 Purpose */}
          <motion.section
            id="purpose"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="02"
              eyebrow="Project purpose"
              title="Building for how people actually shop."
            />

            <p className="max-w-3xl text-lg leading-9 text-[#929B95]">
              The goal was to understand what it takes to build an online
              store that could operate as a real business in Nigeria.
              That meant more than displaying products. It meant supporting
              local payment preferences, managing stock, handling orders
              and giving staff the tools to operate the store.
            </p>

            <div className="mt-9 rounded-2xl border border-[#01bb88]/20 bg-[#01bb88]/[0.05] p-7 sm:p-9">
              <p className="font-serif text-2xl leading-relaxed text-white sm:text-3xl">
                "A good shopping experience must work for both the customer
                placing an order and the people managing it."
              </p>
            </div>
          </motion.section>

          {/* 03 My role */}
          <motion.section
            id="role"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="03"
              eyebrow="My role"
              title="A project I own from idea to implementation."
              description="This is a personal project. I am responsible for the planning, design and technical implementation."
            />

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['Product planning', 'Defining features and shopping workflows.'],
                ['Interface design', 'Planning layouts and responsive experiences.'],
                ['Frontend development', 'Building the storefront and admin interfaces.'],
                ['Backend architecture', 'Designing database structures and secure operations.'],
                ['Payment integration', 'Implementing online and manual payment workflows.'],
                ['Testing', 'Writing validation and database tests.'],
              ].map(([title, description], index) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/[0.07] bg-[#111915] p-5 transition hover:border-[#01bb88]/30"
                >
                  <span className="text-[10px] font-semibold text-[#01bb88]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#929B95]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 04 Objective */}
          <motion.section
            id="objective"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="04"
              eyebrow="Problem or objective"
              title="More than a product catalogue."
              description="The objective was to build the complete shopping journey and the administration behind it."
            />

            <div className="grid gap-3 sm:grid-cols-4">
              {[
                { icon: FiPackage, title: 'Browse', text: 'Discover products and categories.' },
                { icon: FiShoppingBag, title: 'Choose', text: 'Select options and manage a cart.' },
                { icon: FiCreditCard, title: 'Pay', text: 'Complete payment using available methods.' },
                { icon: FiCheck, title: 'Track', text: 'Follow order and payment status.' },
              ].map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/[0.06] bg-[#111915] p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#01bb88]/10 text-[#01bb88]">
                    <Icon size={19} />
                  </div>
                  <p className="mt-5 text-sm font-semibold text-white">
                    {title}
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[#929B95]">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 05 Design approach */}
          <motion.section
            id="approach"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="05"
              eyebrow="Design approach"
              title="Soft visuals. Clear shopping journeys."
              description="The storefront uses a light brand wash, frosted-glass elements and a more editorial visual direction."
            />

            <StorefrontPreview />

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Product discovery
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#929B95]">
                  The catalogue is organised by category and brand. Product
                  cards open a quick options dialog so shoppers can explore
                  choices without leaving the listing.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Responsive design
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#929B95]">
                  The interface was developed in deliberate phases, from
                  layout and navigation to product pages, bag, checkout,
                  accounts and administration.
                </p>
              </div>
            </div>
          </motion.section>

          {/* 06 Technical implementation */}
          <motion.section
            id="implementation"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="06"
              eyebrow="Technical implementation"
              title="The systems behind the storefront."
              description="The application combines customer-facing shopping features with database operations, payment workflows and administration."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-white/[0.07] bg-[#111915] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#01bb88]/30 hover:shadow-xl hover:shadow-black/20"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#01bb88]/10 text-[#01bb88] transition group-hover:bg-[#01bb88] group-hover:text-[#06130E]">
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-5 text-sm font-semibold text-white">
                    {title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-[#929B95]">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <PaymentPreview />

              <div className="rounded-2xl border border-white/[0.07] bg-[#111915] p-6">
                <div className="flex items-center gap-3">
                  <FiLock className="text-[#01bb88]" size={21} />
                  <h3 className="text-sm font-semibold text-white">
                    Payment security
                  </h3>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#929B95]">
                  Online payments use server-side charge verification and
                  a signed webhook handler. Manual transfers require staff
                  review before payment is approved.
                </p>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <p className="text-[10px] uppercase tracking-widest text-[#01bb88]">
                    Important
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[#929B95]">
                    Online payment is switched off until the required
                    configuration is in place.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* 07 Technologies */}
          <motion.section
            id="technologies"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="07"
              eyebrow="Technologies used"
              title="The tools behind the experience."
              description="A modern stack selected for the storefront, database, authentication, payments and testing."
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {technologies.map(([name, category], index) => (
                <div
                  key={name}
                  className="rounded-xl border border-white/[0.07] bg-[#111915] p-5 transition hover:border-[#01bb88]/40"
                >
                  <span className="text-[9px] font-semibold text-[#01bb88]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-white">
                    {name}
                  </h3>
                  <p className="mt-1 text-[10px] text-[#626B65]">
                    {category}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 08 Challenges */}
          <motion.section
            id="challenges"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="08"
              eyebrow="Challenges encountered"
              title="The difficult parts were behind the scenes."
              description="Building the storefront was only one part of the work. Payment reliability, data integrity and file handling introduced additional engineering challenges."
            />

            <div className="space-y-4">
              {challenges.map((challenge) => (
                <div
                  key={challenge.number}
                  className="grid gap-4 rounded-2xl border border-white/[0.07] bg-[#111915] p-6 sm:grid-cols-[55px_1fr]"
                >
                  <span className="font-serif text-2xl text-[#01bb88]">
                    {challenge.number}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {challenge.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#929B95]">
                      {challenge.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 09 Solutions */}
          <motion.section
            id="solutions"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="09"
              eyebrow="Solutions"
              title="Turning technical challenges into workflows."
            />

            <div className="space-y-7">
              {solutions.map((solution) => (
                <div
                  key={solution.number}
                  className="grid gap-4 border-b border-white/[0.08] pb-7 sm:grid-cols-[70px_1fr]"
                >
                  <span className="font-serif text-3xl text-[#01bb88]">
                    {solution.number}
                  </span>

                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {solution.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-[#929B95]">
                      {solution.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 10 Current status */}
          <motion.section
            id="status"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="10"
              eyebrow="Current status"
              title="Built in code. Still being prepared for launch."
            />

            <div className="rounded-3xl border border-[#C79554]/20 bg-[#C79554]/[0.06] p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C79554]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#D5B17E]">
                  In development
                </span>
              </div>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[#B5BDB8]">
                The storefront, administration tools and both payment
                workflows are implemented in the codebase. Online payments
                remain disabled by default, and the complete payment flow
                has not yet been confirmed with live customers.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  'Storefront and administration implemented',
                  'Manual bank transfer workflow implemented',
                  'Korapay integration in the codebase',
                  'Live payment testing still outstanding',
                ].map((item, index) => (
                  <div key={item} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 rounded-full p-1 ${
                        index < 3
                          ? 'bg-[#01bb88]/15 text-[#01bb88]'
                          : 'bg-[#C79554]/15 text-[#D5B17E]'
                      }`}
                    >
                      {index < 3 ? <FiCheck size={12} /> : <FiArrowRight size={12} />}
                    </span>
                    <span className="text-xs leading-6 text-[#929B95]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* 11 What I learned */}
          <motion.section
            id="learned"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="11"
              eyebrow="What I learned"
              title="The most valuable lessons came from building the whole system."
            />

            <div className="space-y-5">
              {[
                {
                  title: 'The invisible work matters.',
                  text: 'Stock reservations, payment states and administration are just as important as the storefront.',
                },
                {
                  title: 'Local payment habits shape products.',
                  text: 'Supporting bank transfers properly required more thought than simply adding a payment gateway.',
                },
                {
                  title: 'Security should be designed early.',
                  text: 'Row-level security and server-side checks are easier to establish from the beginning than to retrofit later.',
                },
              ].map((lesson, index) => (
                <div key={lesson.title} className="flex gap-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#01bb88]/10 font-serif text-sm text-[#01bb88]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {lesson.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#929B95]">
                      {lesson.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 12 Potential next steps */}
          <motion.section
            id="next"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28"
          >
            <SectionHeading
              number="12"
              eyebrow="Potential next steps"
              title="What's next for Blush & Balm?"
              description="The next phase is about validating the full shopping experience and preparing the brand for a real launch."
            />

            <div className="space-y-4">
              {[
                {
                  number: '01',
                  title: 'Complete payment testing',
                  text: "Test the full Korapay payment flow in test mode and work through the launch checklist.",
                },
                {
                  number: '02',
                  title: 'Expand the catalogue',
                  text: 'Introduce additional beauty categories beyond lip care.',
                },
                {
                  number: '03',
                  title: 'Prepare for launch',
                  text: 'Add real product photography, brand content and final storefront details.',
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="flex gap-5 rounded-xl border border-white/[0.07] bg-[#111915] p-5"
                >
                  <span className="font-serif text-2xl text-[#01bb88]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#929B95]">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Closing CTA */}
          <section className="relative overflow-hidden rounded-[28px] border border-[#01bb88]/20 bg-[#111915] p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#01bb88]/10 blur-[80px]" />

            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#01bb88]">
                Have something in mind?
              </p>

              <h2 className="mt-5 max-w-xl text-3xl font-medium leading-tight text-white sm:text-5xl">
                Let's build something that makes an impact.
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#929B95]">
                Have an idea for a website, web application or digital
                product? I'd love to hear about it.
              </p>

              <Link
                href="/#contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#01bb88] px-6 py-4 text-xs font-semibold text-[#06130E] transition hover:bg-white"
              >
                Let's talk <FiArrowUpRight />
              </Link>
            </div>
          </section>

          {/* Project navigation */}
          <div className="flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
            <Link
              href="/#projects"
              className="group flex items-center gap-3 text-xs font-semibold text-[#929B95] transition hover:text-[#01bb88]"
            >
              <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
              Back to all projects
            </Link>

            <span className="text-[10px] uppercase tracking-widest text-[#626B65]">
              Beauty Commerce / Case study
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#070A08]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
          <Link
            href="/"
            className="text-xl font-bold tracking-tighter text-white"
          >
            ishola<span className="text-[#01bb88]">.</span>
          </Link>

          <p className="text-[10px] text-[#626B65]">
            © {new Date().getFullYear()} Ishola. All rights reserved.
          </p>

          <Link
            href="/#projects"
            className="flex items-center gap-2 text-xs font-semibold text-[#929B95] transition hover:text-[#01bb88]"
          >
            Explore more projects <FiArrowUpRight />
          </Link>
        </div>
      </footer>
    </main>
  );
}
