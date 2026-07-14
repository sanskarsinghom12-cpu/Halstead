'use client';

import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') || '');
    const email = String(form.get('email') || '');
    const message = String(form.get('message') || '');

    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address.';
    if (message.trim().length < 10) next.message = 'Message should be at least 10 characters.';

    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-3 py-10">
        <Check size={28} strokeWidth={1.5} />
        <p className="font-display text-xl">Message sent.</p>
        <p className="text-sm text-stone2">We&apos;ll get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="name" className="text-xs uppercase tracking-widest2 font-mono">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className="w-full bg-transparent border-b border-line dark:border-lineDark py-2.5 mt-2 outline-none focus:border-ink dark:focus:border-paper transition-colors"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="text-xs text-rust mt-1.5">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="text-xs uppercase tracking-widest2 font-mono">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="w-full bg-transparent border-b border-line dark:border-lineDark py-2.5 mt-2 outline-none focus:border-ink dark:focus:border-paper transition-colors"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="text-xs text-rust mt-1.5">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="subject" className="text-xs uppercase tracking-widest2 font-mono">
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          className="w-full bg-transparent border-b border-line dark:border-lineDark py-2.5 mt-2 outline-none focus:border-ink dark:focus:border-paper transition-colors"
        >
          <option>Order Question</option>
          <option>Sizing Help</option>
          <option>Returns & Exchanges</option>
          <option>Wholesale Inquiry</option>
          <option>Something Else</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-xs uppercase tracking-widest2 font-mono">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full bg-transparent border-b border-line dark:border-lineDark py-2.5 mt-2 outline-none focus:border-ink dark:focus:border-paper transition-colors resize-none"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-rust mt-1.5">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send Message
      </button>
    </form>
  );
}
