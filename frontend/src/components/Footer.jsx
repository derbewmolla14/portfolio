import { ArrowUp, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-6 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-copy sm:flex-row">
        <p>© {new Date().getFullYear()} Molla Derbew</p>
        <p className="inline-flex items-center gap-1.5">
          Built with care <Heart className="text-blue" size={13} />
        </p>
        <a
          className="inline-flex items-center gap-2 font-semibold text-ink transition hover:text-blue"
          href="#home"
        >
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
