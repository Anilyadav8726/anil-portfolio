import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<FormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'inquiry' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'inquiry') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored gracefully if clipboard permissions are restricted
    }
  };

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) {
      nextErrors.subject = 'Please add a subject for your message.';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedInquiry({ ...values });
    setValues({ name: '', email: '', subject: '', message: '' });
  };

  const mailtoHref = submittedInquiry
    ? `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(
        submittedInquiry.subject
      )}&body=${encodeURIComponent(
        `From: ${submittedInquiry.name} (${submittedInquiry.email})\n\n${submittedInquiry.message}`
      )}`
    : `mailto:${portfolioData.personal.email}`;

  return (
    <section id="contact" className="border-b border-slate-800/70 py-16 sm:py-20 bg-[#070B16]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">06. Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Let&apos;s Connect &amp; Collaborate
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Open to software engineering, AI/ML internships, entry-level roles, and collaborative technical projects.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 divide-y divide-slate-800/70">
                {/* Email */}
                <div className="pb-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <a
                      href={`mailto:${portfolioData.personal.email}`}
                      className="mt-1 flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors truncate"
                    >
                      <Mail className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">{portfolioData.personal.email}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(portfolioData.personal.email, 'email')}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-blue-500/60 hover:text-white transition-colors shrink-0 cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="py-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Phone</p>
                    <a
                      href={portfolioData.personal.phoneHref}
                      className="mt-1 flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                      <span>{portfolioData.personal.phone}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(portfolioData.personal.phone, 'phone')}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-blue-500/60 hover:text-white transition-colors shrink-0 cursor-pointer"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <div className="py-4">
                  <p className="text-xs font-medium text-slate-400">LinkedIn</p>
                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors"
                  >
                    <Linkedin className="h-4 w-4 text-violet-400 shrink-0" aria-hidden="true" />
                    <span className="truncate">linkedin.com/in/anil-yadav-0308ba253</span>
                  </a>
                </div>

                {/* GitHub */}
                <div className="pt-4">
                  <p className="text-xs font-medium text-slate-400">GitHub</p>
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors"
                  >
                    <Github className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                    <span className="truncate">github.com/Anilyadav8726</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 sm:p-8">
                {submittedInquiry ? (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-200">
                      <Check className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Message Ready to Send
                        </p>
                        <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                          Your message for Anil Kumar Yadav has been formatted. Open it in your email app to send directly, or copy the message details below.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-colors"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `To: ${portfolioData.personal.email}\nSubject: ${submittedInquiry.subject}\nFrom: ${submittedInquiry.name} (${submittedInquiry.email})\n\n${submittedInquiry.message}`,
                            'inquiry'
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedField === 'inquiry' ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmittedInquiry(null)}
                        className="ml-auto text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={values.name}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={values.subject}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, subject: e.target.value }));
                          if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                        }}
                        placeholder="Internship / Role / Project Collaboration"
                        aria-invalid={Boolean(errors.subject)}
                        className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Tell me about the opportunity or project..."
                        aria-invalid={Boolean(errors.message)}
                        className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none resize-y"
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
