
'use client';

import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiMessageCircle,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
} from 'react-icons/fi';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const contactLinks = [
  {
    label: 'Email',
    value: 'sannisodiq031@gmail.com',
    href: 'mailto:sannisodiq031@gmail.com',
    icon: FiMail,
  },
  {
    label: 'GitHub',
    value: 'github.com/Ishola031',
    href: 'https://github.com/Ishola031',
    icon: FiGithub,
  },
  // {
  //   label: 'LinkedIn',
  //   value: 'Connect with me',
  //   href: 'https://www.linkedin.com/',
  //   icon: FiLinkedin,
  // },
  {
    label: 'WhatsApp',
    value: "+2349159533370",
    href: 'https://wa.link/zgx0cz',
    icon: FiMessageCircle,
  },
];

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [status, setStatus] = useState({
    type: '',
    message: '',
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Submit contact form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setStatus({
      type: '',
      message: '',
    });

    if (!API_URL) {
      setStatus({
        type: 'error',
        message: 'Server configuration error. Please try again later.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(
        `${API_URL.replace(/\/+$/, '')}/api/contact/`,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
          timeout: 20000,
        }
      );

      if (response.status === 201) {
        setFormData(initialForm);

        setStatus({
          type: 'success',
          message:
            "Your message has been received successfully. Thank you for reaching out! I'll get back to you soon.",
        });
      }
    } catch (error) {
      console.error(
        'Contact form submission error:',
        error.response?.data || error.message
      );

      const responseData = error.response?.data;

      const errorMessage =
        responseData?.detail ||
        responseData?.message ||
        responseData?.non_field_errors?.[0] ||
        Object.values(responseData || {})
          .flat()
          .find((value) => typeof value === 'string') ||
        (error.code === 'ECONNABORTED'
          ? 'The request took too long. Please try again.'
          : 'Unable to send your message. Please try again.');

      setStatus({
        type: 'error',
        message: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#090D0B] px-6 py-16 text-white md:px-12 lg:px-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#01bb88]/[0.06] blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#01bb88]/[0.04] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#01bb88]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#01bb88]">
              06 / Get in Touch
            </span>
          </div>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Have an idea
            <br />
            worth <span className="text-[#01bb88]">building?</span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#89918C] md:text-lg">
            I'm always open to exciting ideas, creative collaborations, and
            interesting challenges. Whether you need a website, a web
            application, or a unique digital experience, let's talk about
            bringing your idea to life.
          </p>
        </motion.div>

        {/* Contact content */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-[#626B65]">
              Contact Information
            </p>

            <div className="space-y-3">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={
                      item.label === 'Email' ? undefined : '_blank'
                    }
                    rel="noopener noreferrer"
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center justify-between border-b border-white/[0.08] py-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#01bb88] transition-all duration-300 group-hover:border-[#01bb88]/40 group-hover:bg-[#01bb88]/10">
                        <Icon size={19} />
                      </div>

                      <div>
                        <p className="mb-1 text-xs uppercase tracking-widest text-[#626B65]">
                          {item.label}
                        </p>

                        <p className="text-sm text-[#D5DBD7] transition-colors group-hover:text-[#01bb88]">
                          {item.value}
                        </p>
                      </div>
                    </div>

                    <FiArrowUpRight
                      size={19}
                      className="text-[#626B65] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#01bb88]"
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* Availability card */}
            <div className="mt-12 rounded-2xl border border-[#01bb88]/15 bg-[#01bb88]/[0.04] p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#01bb88] opacity-50" />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#01bb88]" />
                </span>

                <span className="text-xs font-semibold uppercase tracking-widest text-[#01bb88]">
                  Open to opportunities
                </span>
              </div>

              <p className="text-sm leading-7 text-[#89918C]">
                Have a project in mind or just want to connect? My inbox is
                always open for meaningful conversations.
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-white/[0.08] bg-[#0D120F] p-6 md:p-9"
          >
            <div className="mb-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#01bb88]">
                Let's Talk
              </p>

              <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
                Send me a message.
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#737D76]">
                Tell me a little about what you're working on.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and email */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-3 block text-xs font-medium text-[#A6AEA9]"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={150}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full border-b border-white/10 bg-transparent pb-4 text-sm text-white outline-none transition-colors placeholder:text-[#465049] focus:border-[#01bb88]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-3 block text-xs font-medium text-[#A6AEA9]"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full border-b border-white/10 bg-transparent pb-4 text-sm text-white outline-none transition-colors placeholder:text-[#465049] focus:border-[#01bb88]"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-3 block text-xs font-medium text-[#A6AEA9]"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={200}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full border-b border-white/10 bg-transparent pb-4 text-sm text-white outline-none transition-colors placeholder:text-[#465049] focus:border-[#01bb88]"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-3 block text-xs font-medium text-[#A6AEA9]"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea..."
                  className="w-full resize-none border-b border-white/10 bg-transparent pb-4 text-sm text-white outline-none transition-colors placeholder:text-[#465049] focus:border-[#01bb88]"
                />
              </div>

              {/* Success and error feedback */}
              {status.message && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                    status.type === 'success'
                      ? 'border-[#01bb88]/20 bg-[#01bb88]/[0.07] text-[#54d9ae]'
                      : 'border-red-500/20 bg-red-500/[0.07] text-red-400'
                  }`}
                >
                  {status.type === 'success' ? (
                    <FiCheckCircle className="mt-1 shrink-0" size={17} />
                  ) : (
                    <FiAlertCircle className="mt-1 shrink-0" size={17} />
                  )}

                  <p>{status.message}</p>
                </motion.div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#01bb88] px-6 py-4 text-sm font-semibold text-[#06130E] transition-all duration-300 hover:bg-[#00d99c] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Sending message...' : 'Send Message'}

                <FiSend
                  size={17}
                  className={`transition-transform ${
                    isSubmitting
                      ? 'animate-pulse'
                      : 'group-hover:translate-x-1 group-hover:-translate-y-1'
                  }`}
                />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Bottom text */}
        <div className="mt-24 border-t border-white/[0.08] pt-8">
          <p className="text-center text-xs tracking-wide text-[#626B65]">
            Have a great idea? Let's make something meaningful together.
          </p>
        </div>
      </div>
    </section>
  );
}
