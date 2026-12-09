import { BookOpen, GraduationCap, Waves } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const focusAreas = [
  {
    icon: Waves,
    title: "Water resources & irrigation",
    text: "Hydraulic and water engineering coursework, engineering design, and resource-aware thinking.",
  },
  {
    icon: GraduationCap,
    title: "Software engineering",
    text: "Full-stack web and mobile products that make complex work easier to understand and use.",
  },
];

export default function About() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="From discipline to practical"
            title="Turning engineering rigor into useful work."
          />
          <p className="mt-6 max-w-xl text-base leading-8 text-copy">
            I&apos;m Molla Derbew. I bring the discipline of structured study
            and engineering design into hands-on software, hardware and
            education projects. I study Water Resources &amp; Irrigation
            Engineering and Software Engineering at Wollo University (KIOT),
            connecting physical infrastructure with practical digital tools.
          </p>
          <p className="mt-6 text-sm font-bold text-blue">
            Learning content for curious minds
          </p>
          <p className="mt-2 text-xs text-copy">
            On YouTube I create learning resources on coding (HTML, CSS and
            JavaScript), University Freshman Mathematics, Physics and other
            academic courses. My educational content includes video lectures
            and structured presentation materials.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 100}>
              <article className="h-full rounded-3xl border border-line bg-white p-6 shadow-[0_4px_18px_rgba(13,49,100,0.04)] transition hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(13,49,100,0.1)] sm:p-7">
                <span className="mb-10 grid size-12 place-items-center rounded-2xl bg-blue-soft text-blue">
                  <Icon size={22} />
                </span>
                <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-copy">{text}</p>
              </article>
            </Reveal>
          ))}
          <Reveal className="sm:col-span-2" delay={200}>
            <article className="flex flex-col justify-between gap-5 rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:p-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  My vision
                </p>
                <p className="mt-3 max-w-xl font-display text-xl font-semibold leading-snug sm:text-2xl">
                  Build intelligent systems that move sustainable
                  infrastructure forward.
                </p>
              </div>
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-gold">
                <BookOpen size={26} />
              </span>
            </article>
          </Reveal>
        </div>
      </div>

      <Reveal className="mx-auto mt-20 max-w-7xl border-t border-line pt-12 sm:mt-24 sm:pt-16">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue">
              The convergence
            </p>
            <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.04em] text-ink sm:text-3xl">
              From signals in the field to decisions on screen.
            </h3>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-copy">
            My work connects cloud APIs, sensor telemetry and water-domain
            engineering in one practical loop — so the systems people rely on
            can be monitored, understood and improved.
          </p>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {[
            [
              "Platform engineering",
              "Full-stack web and mobile applications, APIs, data workflows and clear user interfaces.",
            ],
            [
              "IoT telemetry & automation",
              "Sensor integrations, real-time monitoring, cloud pipelines and actionable dashboards.",
            ],
            [
              "Learning & engineering",
              "Coding and academic learning materials, hydraulic coursework and water/irrigation system design.",
            ],
          ].map(([title, text], index) => (
            <article
              className="rounded-2xl border border-line bg-white p-5"
              key={title}
            >
              <p className="mb-3 font-display text-base font-bold text-ink">
                <span className="mr-2 text-gold">0{index + 1}</span>
                {title}
              </p>
              <p className="text-sm leading-6 text-copy">{text}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

