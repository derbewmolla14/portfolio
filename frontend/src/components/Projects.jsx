import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";
import { projects } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Skills from "./Skills.jsx";

export default function Projects() {
  return (
    <section id="projects" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title="What I have built."
              copy="A selection of the platforms and systems I am building at the intersection of software, water and education."
            />
            <a
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue transition hover:text-ink"
              href="https://github.com/derbewmolla14"
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.name}
              className={index === 0 ? "lg:col-span-2" : ""}
              delay={index * 90}
            >
              <ProjectCard project={project} featured={index === 0} />
            </Reveal>
          ))}
        </div>
        <Skills />
      </div>
    </section>
  );
}

function ProjectCard({ project, featured }) {
  const [activeImage, setActiveImage] = useState(0);
  const images = project.images || [];
  const currentImage = images[activeImage];

  function showImage(offset) {
    setActiveImage((current) => (current + offset + images.length) % images.length);
  }

  return (
    <article
      className={`group overflow-hidden rounded-[1.75rem] border border-line bg-paper transition duration-300 hover:-translate-y-1 hover:border-[#a8c4e5] hover:shadow-[0_16px_40px_rgba(13,49,100,0.12)] ${
        featured ? "grid lg:grid-cols-[1.05fr_0.95fr]" : "flex h-full flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-ink ${
          featured ? "min-h-64 lg:min-h-[25rem]" : "h-56"
        }`}
      >
        {currentImage ? (
          <>
            <img
              key={currentImage.src}
              className="absolute inset-0 size-full object-cover transition duration-500"
              src={currentImage.src}
              alt={currentImage.alt}
              loading="lazy"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label={`Previous ${project.name} image`}
                  onClick={() => showImage(-1)}
                  className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-ink/70 text-white shadow-lg backdrop-blur transition hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-4"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label={`Next ${project.name} image`}
                  onClick={() => showImage(1)}
                  className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-ink/70 text-white shadow-lg backdrop-blur transition hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4"
                >
                  <ArrowRight size={18} />
                </button>
                <div
                  className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-ink/75 px-3 py-2 text-white shadow backdrop-blur"
                  aria-label={`${activeImage + 1} of ${images.length} images`}
                >
                  <span className="text-[11px] font-semibold tabular-nums">
                    {activeImage + 1} / {images.length}
                  </span>
                  <span className="flex items-center gap-1" aria-hidden="true">
                    {images.map((image, index) => (
                      <span
                        key={image.src}
                        className={`size-1.5 rounded-full transition ${
                          activeImage === index ? "bg-gold" : "bg-white/55"
                        }`}
                      />
                    ))}
                  </span>
                </div>
              </>
            )}
          </>
        ) : (
          <div className="flex h-full min-h-56 flex-col justify-between bg-gradient-to-br from-ink-deep via-ink to-blue p-6 text-white sm:p-8">
            <div className="flex items-start justify-between">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                {project.name}
              </span>
              <Code2 className="text-white/70" size={20} />
            </div>
            <p className="font-display text-3xl font-bold">{project.name}</p>
          </div>
        )}
        {project.accent === "water" && (
          <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-ink/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
            Live platform
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-blue">
          {project.category}
        </p>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-copy">
          {project.description}
        </p>
        <ul className="mt-5 grid gap-2">
          {project.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-2.5 text-sm leading-5 text-ink/80"
            >
              <span className="mt-0.5 text-blue">
                <Check size={15} strokeWidth={2.5} />
              </span>
              {detail}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2">
          <a
            className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-ink transition hover:bg-[#e8b12e]"
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
          >
            Live demo
            <ExternalLink size={14} />
          </a>
          <a
            className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:border-gold hover:bg-paper"
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

