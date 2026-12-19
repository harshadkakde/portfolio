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
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-96 bg-gradient-to-b from-transparent to-[#040812]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#4D8DFF]/18 via-[#101E35]/25 to-transparent blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="cinema-glass rounded-3xl px-6 py-14 sm:px-12 sm:py-16"
      >
        <span className="font-mono text-xs tracking-[0.3em] text-[#8CCBFF] uppercase">
          08 // FINAL SCENE
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.65 }}
          className="cinema-title-glow font-display mt-4 text-3xl font-bold tracking-tight text-[#F2F6FC] uppercase sm:text-5xl md:text-6xl"
        >
          THE FUTURE IS STILL LOADING.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-3 bg-gradient-to-r from-[#4D8DFF] to-[#8CCBFF] bg-clip-text font-display text-2xl font-bold tracking-wide text-transparent uppercase sm:text-3xl"
        >
          AND I&apos;M BUILDING IT.
        </motion.p>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#9EACC3] sm:text-lg">
          Let&apos;s create something extraordinary together.
        </p>

        {/* Glowing GitHub, LinkedIn & Email */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#4D8DFF]/50 bg-[#4D8DFF]/15 px-5 py-2.5 font-mono text-xs font-semibold text-[#F2F6FC] shadow-[0_0_20px_rgba(77,141,255,0.2)] transition hover:bg-[#4D8DFF]"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#1D2C46] bg-[#0B1426] px-5 py-2.5 font-mono text-xs font-semibold text-[#8CCBFF] transition hover:border-[#8CCBFF] hover:bg-[#101E35]"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-[#1D2C46] bg-[#0B1426] px-5 py-2.5 font-mono text-xs font-semibold text-[#F2F6FC] transition hover:border-[#4D8DFF]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Mail className="h-4 w-4 text-[#8CCBFF]" />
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
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#4D8DFF] to-[#2563EB] px-8 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#F2F6FC] uppercase shadow-[0_0_30px_rgba(77,141,255,0.4)] transition hover:scale-[1.03]"
          >
            <Send className="h-4 w-4" />
            {showForm ? 'Close Message Box' : 'Contact Me'}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-xl space-y-4 border-t border-[#1D2C46] pt-8 text-left"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cinema-name"
                  className="mb-1.5 block font-mono text-xs text-[#9EACC3]"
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
                  className="w-full rounded-xl border border-[#1D2C46] bg-[#060B18] px-4 py-2.5 text-sm text-[#F2F6FC] placeholder-[#9EACC3]/50 focus:border-[#4D8DFF] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="cinema-email"
                  className="mb-1.5 block font-mono text-xs text-[#9EACC3]"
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
                  className="w-full rounded-xl border border-[#1D2C46] bg-[#060B18] px-4 py-2.5 text-sm text-[#F2F6FC] placeholder-[#9EACC3]/50 focus:border-[#4D8DFF] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="cinema-message"
                className="mb-1.5 block font-mono text-xs text-[#9EACC3]"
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
                className="w-full rounded-xl border border-[#1D2C46] bg-[#060B18] px-4 py-2.5 text-sm text-[#F2F6FC] placeholder-[#9EACC3]/50 focus:border-[#4D8DFF] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#4D8DFF] px-6 py-2.5 font-mono text-xs font-semibold text-[#060B18] transition hover:bg-[#8CCBFF]"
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

      <footer className="mt-14 font-mono text-xs text-[#9EACC3]">
        {PROFILE.upperName} • {PROFILE.location} • Built with React, Three.js, GSAP &amp; TypeScript
      </footer>
    </section>
  );
}
