import { ArrowUpRight, Boxes, Code2, Cpu, Smartphone } from "lucide-react";
import { skillGroups } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const icons = [Code2, Boxes, Smartphone, Cpu];

export default function Skills() {
  return (
    <section id="skills" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Tools & disciplines"
              title="A toolkit for connecting the dots."
              copy="The blend of software and engineering skills I draw on to take an idea from problem to practical product."
            />
            <a
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-gold"
              href="https://github.com/derbewmolla14"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={group.title} delay={index * 75}>
                <article className="h-full rounded-3xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5 sm:p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-blue-soft text-blue">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-2 min-h-12 text-xs leading-5 text-copy">
                    {group.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

