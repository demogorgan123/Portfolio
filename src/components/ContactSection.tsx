import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface SavedInquiry {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'sumit_portfolio_last_inquiry';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [lastInquiry, setLastInquiry] = useState<SavedInquiry | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setLastInquiry(JSON.parse(raw) as SavedInquiry);
      }
    } catch {
      // Ignore storage read failures
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = (data: { name: string; email: string; subject: string; message: string }) => {
    const mailSubject = encodeURIComponent(data.subject || `Portfolio Inquiry from ${data.name}`);
    const mailBody = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    return `mailto:${PROFILE.links.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so I can reply.');
      return;
    }

    setError(null);

    const saved: SavedInquiry = {
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'Collaboration / Research Inquiry',
      message: trimmedMessage,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage write failures
    }

    setLastInquiry(saved);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left column: Direct contact channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#F2B705]">05. Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Let&apos;s Talk Data &amp; Research
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A7B4] sm:text-base">
              Open to statistics research collaborations, data analysis internships, student
              community events, or feedback on the SEER-Cancer-Analysis repository.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#232730] pt-8">
              <div className="flex items-center justify-between gap-4 rounded-lg border border-[#232730] bg-[#101216] p-4">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-xs text-[#787F8E]">
                    <Mail className="h-3.5 w-3.5" />
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="mt-1 block truncate font-mono text-xs text-[#F4F4F6] hover:text-[#F2B705] sm:text-sm"
                  >
                    {PROFILE.links.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#2D3340] px-3 text-xs font-medium text-[#D0D5DE] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F2B705]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-lg border border-[#232730] bg-[#101216] px-4 py-3 text-sm font-medium text-[#D0D5DE] transition-colors hover:border-[#F2B705] hover:text-[#F2B705]"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-lg border border-[#232730] bg-[#101216] px-4 py-3 text-sm font-medium text-[#D0D5DE] transition-colors hover:border-[#F2B705] hover:text-[#F2B705]"
                >
                  <Github className="h-4 w-4 shrink-0" />
                  GitHub
                </a>
              </div>

              <p className="flex items-center gap-2 pt-2 text-xs text-[#787F8E]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {PROFILE.location}
              </p>
            </div>
          </div>

          {/* Right column: Validated contact form */}
          <div className="rounded-xl border border-[#232730] bg-[#101216] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#F4F4F6]">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-[#787F8E]">
              Draft your inquiry below — you can save a receipt here and launch it directly in
              your email client.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#D0D5DE]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Ananya Sharma"
                    className="mt-2 h-11 w-full rounded-md border border-[#232730] bg-[#08090B] px-3.5 text-sm text-[#F4F4F6] placeholder:text-[#5C6475] focus:border-[#F2B705] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#D0D5DE]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 h-11 w-full rounded-md border border-[#232730] bg-[#08090B] px-3.5 text-sm text-[#F4F4F6] placeholder:text-[#5C6475] focus:border-[#F2B705] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#D0D5DE]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Research collaboration, internship, or project question"
                  className="mt-2 h-11 w-full rounded-md border border-[#232730] bg-[#08090B] px-3.5 text-sm text-[#F4F4F6] placeholder:text-[#5C6475] focus:border-[#F2B705] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#D0D5DE]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about your project, timeline, or question..."
                  className="mt-2 w-full rounded-md border border-[#232730] bg-[#08090B] p-3.5 text-sm leading-relaxed text-[#F4F4F6] placeholder:text-[#5C6475] focus:border-[#F2B705] focus:outline-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-md border border-[#7F1D1D] bg-[#241114] px-3.5 py-2.5 text-xs text-[#FCA5A5]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#08090B] transition-colors hover:bg-[#FFD042] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101216]"
                >
                  <Send className="h-4 w-4" />
                  Prepare Message
                </button>
              </div>
            </form>

            {lastInquiry && (
              <div className="mt-6 rounded-lg border border-[#2E3828] bg-[#121711] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#86EFAC] shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-[#F4F4F6]">
                        Message draft saved ({lastInquiry.submittedAt})
                      </p>
                      <p className="mt-1 text-xs text-[#A1A7B4]">
                        {lastInquiry.subject} — from {lastInquiry.name} ({lastInquiry.email})
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLastInquiry(null);
                      try {
                        window.localStorage.removeItem(STORAGE_KEY);
                      } catch {
                        // Ignore
                      }
                    }}
                    className="text-xs text-[#787F8E] hover:text-[#F4F4F6]"
                  >
                    Dismiss
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 pl-6">
                  <a
                    href={buildMailtoHref(lastInquiry)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#3E4C35] bg-[#182016] px-3 py-1.5 text-xs font-medium text-[#BBF7D0] transition-colors hover:bg-[#222D1F]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send via Email App
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
