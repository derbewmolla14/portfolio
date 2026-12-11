import { ArrowDown, ArrowUpRight, Droplets, Sparkles } from "lucide-react";

const highlights = [
  ["200+", "students guided"],
  ["10+", "projects delivered"],
  ["5+", "communities impacted"],
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40"
    >
      <div className="pointer-events-none absolute -right-36 -top-32 size-[34rem] rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-48 top-56 size-[30rem] rounded-full bg-blue/5 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue shadow-sm">
            <span className="size-2 rounded-full bg-gold" />
            Water systems <span className="text-line">/</span> Software
          </p>
          <h1 className="max-w-4xl font-display text-[clamp(2.8rem,7vw,5.75rem)] font-bold leading-[0.99] tracking-[-0.065em] text-ink">
            Building practical technology for{" "}
            <span className="relative inline-block">
              water
              <span className="absolute -bottom-1 left-0 -z-10 h-3 w-full rounded-full bg-gold/70 sm:-bottom-2 sm:h-4" />
            </span>{" "}
            and learning.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-copy sm:text-lg sm:leading-8">
            I&apos;m Molla Derbew — a water engineering and software developer
            bringing field systems and digital products together for real-world
            impact.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-ink/15 transition hover:-translate-y-0.5 hover:bg-ink-deep"
            >
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-6 py-3.5 text-sm font-bold text-ink transition hover:border-gold hover:bg-white"
            >
              More about me <ArrowDown size={16} />
            </a>
          </div>
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-6">
            {highlights.map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  {value}
                </p>
                <p className="mt-1 text-[11px] leading-4 text-copy sm:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[28rem] lg:justify-self-end">
          <div className="absolute -left-5 top-12 z-10 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-xl shadow-ink/10 backdrop-blur sm:-left-10">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-blue-soft text-blue">
                <Droplets size={20} />
              </span>
              <div>
                <p className="text-xs font-bold text-ink">Water × technology</p>
                <p className="mt-0.5 text-[11px] text-copy">Built for impact</p>
              </div>
            </div>
          </div>
          <div className="absolute -right-3 top-1/3 z-10 grid size-12 place-items-center rounded-2xl bg-gold text-ink shadow-lg sm:-right-5">
            <Sparkles size={21} />
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-2xl shadow-ink/10 sm:rounded-[2.5rem] sm:p-4">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-ink-deep">
              <img
                className="h-[28rem] w-full object-cover object-top sm:h-[38rem] lg:h-[44rem]"
                src="/assets/mollla.png"
                alt="Molla Derbew, software and water engineering student"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-ink-deep/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Molla Derbew
                  </p>
                  <p className="mt-1 text-sm text-white/75">
                    Engineer &amp; software builder
                  </p>
                </div>
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                  Ethiopia
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-2 -z-10 h-28 w-28 rounded-[2rem] bg-gold sm:-left-5 sm:h-36 sm:w-36" />
        </div>
      </div>
    </section>
  );
}
