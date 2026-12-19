import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFinaleSection() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Collaboration Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body={body}`.replace(
      '{body}',
      body
    );
    setSent(true);
  };

  return (
    <section
      id="contact"
      aria-label="To Be Continued Contact Finale"
      className="relative mx-auto max-w-5xl px-4 pt-20 pb-16 text-center sm:px-8"
    >
      {/* Dramatic Finale Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#e11d48]/25 via-[#8b5cf6]/25 to-transparent blur-[100px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
        className="cinema-glass rounded-3xl px-6 py-12 sm:px-12 sm:py-16"
      >
        <span className="font-mono text-xs tracking-[0.3em] text-[#f59e0b] uppercase">
          07 // SEASON FINALE
        </span>

        <h2 className="cinema-title-glow font-display mt-4 text-4xl font-extrabold tracking-tight text-white uppercase sm:text-6xl">
          TO BE CONTINUED...
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#e2daf5]/90 sm:text-lg">
          Every great idea starts with a curious mind. Let&apos;s build something extraordinary.
        </p>

        {/* Social & Contact Links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:border-[#8b5cf6] hover:bg-[#8b5cf6]/20"
          >
            <Github className="h-4 w-4 text-[#a855f7]" />
            GitHub
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:border-[#f59e0b] hover:bg-[#f59e0b]/20"
          >
            <Linkedin className="h-4 w-4 text-[#f59e0b]" />
            LinkedIn
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:border-[#f43f5e]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Mail className="h-4 w-4 text-[#f43f5e]" />
            )}
            <span>{copied ? 'Email Copied' : PROFILE.email}</span>
            <Copy className="h-3.5 w-3.5 opacity-60" />
          </button>
        </div>

        {/* Glowing Contact CTA */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#e11d48] to-[#8b5cf6] px-8 py-3.5 font-mono text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_32px_rgba(225,29,72,0.45)] transition hover:scale-[1.03]"
          >
            <Send className="h-4 w-4" />
            {showForm ? 'Close Message Box' : 'Contact Me'}
          </button>
        </div>

        {/* Expandable Contact Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-xl space-y-4 border-t border-white/10 pt-8 text-left"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cinema-name"
                  className="mb-1.5 block font-mono text-xs text-[#c4b5fd]"
                >
                  NAME
                </label>
                <input
                  id="cinema-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#8b5cf6] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="cinema-email"
                  className="mb-1.5 block font-mono text-xs text-[#c4b5fd]"
                >
                  EMAIL
                </label>
                <input
                  id="cinema-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#8b5cf6] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="cinema-message"
                className="mb-1.5 block font-mono text-xs text-[#c4b5fd]"
              >
                MESSAGE
              </label>
              <textarea
                id="cinema-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share an idea, project, or opportunity..."
                className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#8b5cf6] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#e11d48] px-6 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-[#f43f5e]"
              >
                <Send className="h-3.5 w-3.5" />
                Send Message
              </button>
              {sent && (
                <span className="font-mono text-xs text-emerald-400">
                  Email client opened!
                </span>
              )}
            </div>
          </form>
        )}
      </motion.div>

      <footer className="mt-12 font-mono text-xs text-[#8b7fa8]">
        {PROFILE.upperName} • {PROFILE.location} • Built with React, Three.js, TypeScript &amp; Tailwind CSS
      </footer>
    </section>
  );
}
