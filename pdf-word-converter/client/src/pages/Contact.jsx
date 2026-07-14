import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail } from 'react-icons/hi';
import { useToast } from '../context/ToastContext.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast('Please fill in every field before sending.', 'error');
      return;
    }

    // NOTE: There is no backend endpoint for contact form submissions in this
    // project. Wire this up to an email service (e.g. Nodemailer, Resend,
    // Formspree) or your own API route to actually deliver messages.
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setForm({ name: '', email: '', message: '' });
      showToast("Thanks for reaching out — we'll get back to you soon.", 'success');
    }, 900);
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-10">
          <span className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-500 grid place-items-center mx-auto mb-4">
            <HiOutlineMail className="w-6 h-6" />
          </span>
          <h1 className="font-display font-extrabold text-3xl text-ink-900 dark:text-white">
            Get in touch
          </h1>
          <p className="mt-2 text-ink-500 dark:text-ink-400">
            Found a bug or have a feature request? Send us a note.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-ink-700 dark:text-ink-200 mb-1.5">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 px-4 py-2.5 text-ink-800 dark:text-ink-100 placeholder:text-ink-400 focus:border-brand-400 outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-ink-700 dark:text-ink-200 mb-1.5">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 px-4 py-2.5 text-ink-800 dark:text-ink-100 placeholder:text-ink-400 focus:border-brand-400 outline-none"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-ink-700 dark:text-ink-200 mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="How can we help?"
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 px-4 py-2.5 text-ink-800 dark:text-ink-100 placeholder:text-ink-400 focus:border-brand-400 outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 disabled:opacity-70 text-white font-semibold px-6 py-3 transition-colors shadow-soft"
          >
            {submitting ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
