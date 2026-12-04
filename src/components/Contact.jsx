import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const { ref, isVisible } = useReveal();
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
  )}`;

  const hasSocialLinks = Boolean(socialLinks.github || socialLinks.linkedin);

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
            06. Contact
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Get In Touch
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Feel free to reach out for collaboration, learning opportunities, or project discussions.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct contact cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-zinc-200 transition-colors hover:text-cyan-300"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.email, 'email')}
                aria-label="Copy email address"
                className="shrink-0 rounded-lg border border-zinc-800 bg-zinc-950/70 p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Phone</p>
                  <a
                    href={personalInfo.phoneHref}
                    className="mt-0.5 block text-sm font-medium text-zinc-200 transition-colors hover:text-cyan-300"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                aria-label="Copy phone number"
                className="shrink-0 rounded-lg border border-zinc-800 bg-zinc-950/70 p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {hasSocialLinks && (
              <div className="flex flex-wrap gap-3 pt-1">
                {socialLinks.github && (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Frontend contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-cyan-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-cyan-500/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-zinc-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full resize-y rounded-lg border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-cyan-500/60 focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300"
                >
                  <span>Message prepared! Send it directly via your default email client:</span>
                  <a
                    href={mailtoLink}
                    className="inline-flex items-center gap-1.5 font-semibold text-emerald-200 underline underline-offset-2 hover:text-white"
                  >
                    Open Email Client
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
                >
                  <Send className="h-4 w-4" />
                  Prepare Message
                </button>
                <span className="text-xs text-zinc-500">
                  Or email directly at{' '}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-zinc-300 underline-offset-2 hover:text-cyan-300 hover:underline"
                  >
                    {personalInfo.email}
                  </a>
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
