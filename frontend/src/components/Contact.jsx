import { ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";
import { useState } from "react";
import { socialLinks } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Telegram: Send,
};

export default function Contact() {
  const [feedback, setFeedback] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const name = String(values.get("name")).trim();
    const email = String(values.get("email")).trim();
    const subject = String(values.get("subject")).trim();
    const message = String(values.get("message")).trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:derbewmolla14@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setFeedback("Your email app is opening with your message ready to send.");
    form.reset();
  }

  return (
    <section id="contact" className="px-5 pb-20 pt-12 sm:px-8 sm:pb-28">
      <Reveal>
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-ink shadow-[0_24px_70px_rgba(13,49,100,0.18)] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden p-7 text-white sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full bg-blue/30 blur-3xl" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Let&apos;s work together
              </p>
              <h2 className="mt-4 max-w-lg font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">
                Have a useful problem to solve?
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                I&apos;m open to collaboration on water systems, learning
                platforms and practical software projects. Tell me what you have
                in mind.
              </p>
              <a
                href="mailto:derbewmolla14@gmail.com"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-gold"
              >
                <Mail size={17} />
                derbewmolla14@gmail.com
                <ArrowUpRight size={15} />
              </a>
              <div className="mt-10 flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Connect on ${social.label}`}
                      className="rounded-full border border-white/20 p-3 text-white/80 transition hover:border-gold hover:bg-white/10 hover:text-gold"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="bg-white p-7 sm:p-10 lg:p-12">
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
              <label className="grid gap-2 text-xs font-bold text-ink">
                Your name
                <input
                  className="rounded-xl border border-line bg-paper px-4 py-3 text-sm font-normal text-ink outline-none transition placeholder:text-copy/60 focus:border-blue focus:ring-4 focus:ring-blue/10"
                  name="name"
                  autoComplete="name"
                  placeholder="Name"
                  required
                />
              </label>
              <label className="grid gap-2 text-xs font-bold text-ink">
                Email address
                <input
                  className="rounded-xl border border-line bg-paper px-4 py-3 text-sm font-normal text-ink outline-none transition placeholder:text-copy/60 focus:border-blue focus:ring-4 focus:ring-blue/10"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label className="grid gap-2 text-xs font-bold text-ink sm:col-span-2">
                Subject
                <input
                  className="rounded-xl border border-line bg-paper px-4 py-3 text-sm font-normal text-ink outline-none transition placeholder:text-copy/60 focus:border-blue focus:ring-4 focus:ring-blue/10"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  required
                />
              </label>
              <label className="grid gap-2 text-xs font-bold text-ink sm:col-span-2">
                Message
                <textarea
                  className="min-h-32 resize-y rounded-xl border border-line bg-paper px-4 py-3 text-sm font-normal leading-6 text-ink outline-none transition placeholder:text-copy/60 focus:border-blue focus:ring-4 focus:ring-blue/10"
                  name="message"
                  placeholder="A few details about your project..."
                  required
                />
              </label>
              <button
                className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-ink-deep transition hover:-translate-y-0.5 hover:bg-[#e8b12e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue sm:col-span-2"
                type="submit"
              >
                Prepare email <ArrowUpRight size={16} />
              </button>
              <p
                aria-live="polite"
                className="text-xs leading-5 text-copy sm:col-span-2"
              >
                {feedback}
              </p>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
