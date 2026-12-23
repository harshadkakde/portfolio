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
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      aria-label="The Final Cinematic Scene"
      className="relative mx-auto max-w-5xl px-4 pt-24 pb-20 text-center sm:px-8"
    >
      {/* Dramatic Finale Fade into Darkness */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-96 bg-gradient-to-b from-transparent to-[#120509]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#651D32]/30 via-[#421321]/30 to-transparent blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="cinema-glass rounded-3xl px-6 py-14 sm:px-12 sm:py-16"
      >
        <span className="font-mono text-xs tracking-[0.3em] text-[#C58A9A] uppercase">
          08 // FINAL SCENE
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.65 }}
          className="cinema-title-glow font-cinema mt-4 text-4xl font-normal tracking-[0.05em] text-[#F4EBDD] uppercase sm:text-6xl md:text-7xl"
        >
          THE FUTURE IS STILL LOADING.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-3 bg-gradient-to-r from-[#C58A9A] to-[#F4EBDD] bg-clip-text font-display text-2xl font-bold tracking-wide text-transparent uppercase sm:text-3xl"
        >
          AND I&apos;M BUILDING IT.
        </motion.p>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#E6D8C8] sm:text-lg">
          Let&apos;s create something extraordinary together.
        </p>

        {/* Glowing GitHub, LinkedIn & Email */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#9C5368]/60 bg-[#651D32]/40 px-5 py-2.5 font-mono text-xs font-semibold text-[#F4EBDD] shadow-[0_0_20px_rgba(101,29,50,0.3)] transition hover:bg-[#651D32]"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16] px-5 py-2.5 font-mono text-xs font-semibold text-[#E6D8C8] transition hover:border-[#C58A9A] hover:bg-[#421321]"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16] px-5 py-2.5 font-mono text-xs font-semibold text-[#F4EBDD] transition hover:border-[#9C5368]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Mail className="h-4 w-4 text-[#C58A9A]" />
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
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#651D32] to-[#9C5368] px-8 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#F4EBDD] uppercase shadow-[0_0_30px_rgba(101,29,50,0.45)] transition hover:scale-[1.03]"
          >
            <Send className="h-4 w-4" />
            {showForm ? 'Close Message Box' : 'Contact Me'}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-xl space-y-4 border-t border-[#4A2632] pt-8 text-left"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cinema-name"
                  className="mb-1.5 block font-mono text-xs text-[#E6D8C8]"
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
                  className="w-full rounded-xl border border-[#4A2632] bg-[#19080D] px-4 py-2.5 text-sm text-[#F4EBDD] placeholder-[#B8A59D]/60 focus:border-[#9C5368] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="cinema-email"
                  className="mb-1.5 block font-mono text-xs text-[#E6D8C8]"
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
                  className="w-full rounded-xl border border-[#4A2632] bg-[#19080D] px-4 py-2.5 text-sm text-[#F4EBDD] placeholder-[#B8A59D]/60 focus:border-[#9C5368] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="cinema-message"
                className="mb-1.5 block font-mono text-xs text-[#E6D8C8]"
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
                className="w-full rounded-xl border border-[#4A2632] bg-[#19080D] px-4 py-2.5 text-sm text-[#F4EBDD] placeholder-[#B8A59D]/60 focus:border-[#9C5368] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#9C5368] px-6 py-2.5 font-mono text-xs font-semibold text-[#F4EBDD] transition hover:bg-[#C58A9A] hover:text-[#19080D]"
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

      <footer className="mt-14 font-mono text-xs text-[#B8A59D]">
        {PROFILE.upperName} • {PROFILE.location} • Built with React, Three.js, GSAP &amp; TypeScript
      </footer>
    </section>
  );
}
