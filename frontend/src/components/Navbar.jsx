import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { socialLinks } from "../data/portfolio.js";
import { useTheme } from "./ThemeContext.jsx";

const navigation = [
  ["About", "#about"],
  ["Work", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const nextThemeLabel = isDark ? "light" : "dark";
  const nextThemeAmharic = isDark ? "ብርሃን" : "ጨለማ";

  const themeToggle = (
    <button
      className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-line bg-white px-3 text-xs font-bold text-ink transition hover:border-gold hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue dark:bg-surface dark:text-dark-ink dark:hover:bg-surface-raised"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextThemeLabel} mode (${nextThemeAmharic})`}
      title={`Switch to ${nextThemeLabel} mode`}
    >
      {isDark ? (
        <Sun size={16} aria-hidden="true" />
      ) : (
        <Moon size={16} aria-hidden="true" />
      )}
      <span>{isDark ? "Light" : "Dark"}</span>
      <span className="sr-only">{nextThemeAmharic}</span>
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <a
          className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-ink"
          href="#home"
          aria-label="Molla Derbew home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid size-8 place-items-center rounded-xl bg-ink text-sm text-gold">
            M
          </span>
          <span>Molla Derbew</span>
        </a>

        <div className="ml-auto flex items-center gap-2 md:ml-0 md:order-3">
          {themeToggle}
          <button
            className="grid size-10 place-items-center rounded-full border border-line text-ink dark:text-dark-ink md:hidden"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        <div
          id="primary-navigation"
          className={`absolute inset-x-0 top-[4.5rem] border-b border-line bg-paper px-5 pb-5 pt-2 shadow-lg dark:bg-dark-paper md:static md:flex md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
            menuOpen ? "block" : "hidden md:flex"
          }`}
        >
          <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-7">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-copy transition hover:bg-blue-soft hover:text-ink"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3 border-t border-line pt-4 md:mt-0 md:border-0 md:pt-0">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Molla on ${social.label}`}
                className="rounded-full border border-line p-2 text-copy transition hover:border-gold hover:bg-white hover:text-ink"
              >
                <SocialMark icon={social.icon} />
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-ink-deep transition hover:-translate-y-0.5 hover:bg-[#e8b12e] md:hidden"
            >
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink-deep transition hover:-translate-y-0.5 hover:bg-[#e8b12e] md:order-2 md:inline-flex"
        >
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function SocialMark({ icon }) {
  const paths = {
    github: (
      <>
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.2 13.2 0 0 0-6.9 0C5.4 1.1 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
    telegram: <path d="m22 2-7 20-4-9-9-4Z M22 2 11 13" />,
  };
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {paths[icon]}
    </svg>
  );
}
