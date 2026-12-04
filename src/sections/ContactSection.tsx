import { FormEvent, useState } from 'react';
import { Mail, Github, Linkedin, Send, Check, Copy, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  return (
    <section className="space-y-6">
      <div className="border-b border-[#2a3827] pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#74c958]">
          06 // CONTACT
        </span>
        <h2 className="gta-title mt-1 text-3xl text-white sm:text-5xl">
          ESTABLISH <span className="text-[#f3c64f]">COMMS</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="gta-hud-panel p-6">
            <h3 className="gta-menu-text mb-4 text-xl text-[#f3c64f]">
              DIRECT CHANNELS
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between border border-[#283825] bg-[#0b100b] p-3.5">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="h-5 w-5 shrink-0 text-[#74c958]" />
                  <div className="overflow-hidden">
                    <div className="font-mono text-[10px] uppercase text-[#8da187]">
                      EMAIL
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-medium text-white hover:text-[#f3c64f]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="ml-2 shrink-0 border border-[#3d5238] bg-[#131b13] p-2 text-[#74c958] transition hover:border-[#f3c64f] hover:text-[#f3c64f]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 border border-[#283825] bg-[#0b100b] p-3.5 transition hover:border-[#579c43]"
              >
                <Github className="h-5 w-5 shrink-0 text-[#74c958]" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-[#8da187]">
                    GITHUB
                  </div>
                  <div className="text-sm font-medium text-white">
                    github.com/{PROFILE.githubHandle}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 border border-[#283825] bg-[#0b100b] p-3.5 transition hover:border-[#f3c64f]"
              >
                <Linkedin className="h-5 w-5 shrink-0 text-[#f3c64f]" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-[#8da187]">
                    LINKEDIN
                  </div>
                  <div className="text-sm font-medium text-white">
                    Harshad Kakde
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3 border border-[#283825] bg-[#0b100b] p-3.5">
                <MapPin className="h-5 w-5 shrink-0 text-[#e47d2a]" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-[#8da187]">
                    BASE LOCATION
                  </div>
                  <div className="text-sm font-medium text-white">
                    {PROFILE.location}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="gta-hud-panel p-6 lg:col-span-7">
          <h3 className="gta-menu-text mb-4 text-xl text-[#74c958]">
            SEND DISPATCH MESSAGE
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs uppercase text-[#a8b8a3]"
                >
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full border border-[#2c3c29] bg-[#090d09] px-3.5 py-2.5 text-sm text-white placeholder-[#596855] focus:border-[#f3c64f] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs uppercase text-[#a8b8a3]"
                >
                  YOUR EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-[#2c3c29] bg-[#090d09] px-3.5 py-2.5 text-sm text-white placeholder-[#596855] focus:border-[#f3c64f] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs uppercase text-[#a8b8a3]"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message, project idea, or internship opportunity..."
                className="w-full border border-[#2c3c29] bg-[#090d09] px-3.5 py-2.5 text-sm text-white placeholder-[#596855] focus:border-[#f3c64f] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 border-2 border-[#f3c64f] bg-[#579c43] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#f3c64f]"
              >
                <Send className="h-4 w-4" />
                TRANSMIT MESSAGE
              </button>

              {submitted && (
                <span className="font-mono text-xs text-[#74c958]">
                  Email client opened — ready to send!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
