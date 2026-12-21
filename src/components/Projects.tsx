import { useEffect, useState } from "react";
import { ArrowRight, BedDouble, Check, Layers, type LucideIcon, Ruler, X } from "lucide-react";
import { PROJECTS, photo, type Project } from "../data/site";
import {
  calculate,
  floorsLabel,
  formatMln,
  formatRub,
  TECH_LABEL,
  type CalcInput,
} from "../lib/pricing";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

interface ProjectsProps {
  onPreset: (preset: CalcInput) => void;
}

type Filter = "all" | 1 | 2;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Все проекты" },
  { value: 1, label: "Одноэтажные" },
  { value: 2, label: "Двухэтажные" },
];

function Spec({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-ink-muted">
        <Icon className="h-4 w-4" aria-hidden="true" />
        {label}
      </dt>
      <dd className="font-display text-xl font-bold tabular-nums">{value}</dd>
    </div>
  );
}

function ProjectCard({
  project,
  number,
  wide,
  onOpen,
  onCalc,
}: {
  project: Project;
  number: number;
  wide: boolean;
  onOpen: () => void;
  onCalc: () => void;
}) {
  const estimate = calculate({
    area: project.area,
    tech: project.tech,
    floors: project.floors,
  });

  return (
    <Reveal className={`group flex flex-col ${wide ? "md:col-span-7" : "md:col-span-5"}`}>
      <article className="flex flex-1 flex-col">
        <div className="overflow-hidden bg-stone">
          <SafeImage
            src={photo(project.image, 1400, 1000)}
            alt={project.alt}
            className="h-[380px] w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03] md:h-[520px]"
          />
        </div>

        <div className="flex flex-1 flex-col pt-7">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-terra-deep">
                Проект {String(number).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.02em]">
                {project.name}
              </h3>
            </div>
            <p className="shrink-0 text-right">
              <span className="block text-sm text-ink-muted">Ориентировочно</span>
              <span className="block font-display text-2xl font-bold tabular-nums">
                {formatMln(estimate.total)}
              </span>
            </p>
          </div>

          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{project.tagline}</p>

          <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-mist py-6">
            <Spec icon={Ruler} label="Площадь" value={`${project.area} м²`} />
            <Spec icon={Layers} label="Этажность" value={floorsLabel(project.floors)} />
            <Spec icon={BedDouble} label="Спальни" value={String(project.bedrooms)} />
          </dl>

          <p className="mt-5 text-sm text-ink-muted">
            Технология: <span className="font-semibold text-graphite">{TECH_LABEL[project.tech]}</span>
          </p>

          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <button type="button" onClick={onOpen} className="btn-ghost">
              Подробнее
            </button>
            <button type="button" onClick={onCalc} className="btn-primary">
              Рассчитать для дома
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectModal({
  project,
  onClose,
  onCalc,
  onContact,
}: {
  project: Project;
  onClose: () => void;
  onCalc: () => void;
  onContact: () => void;
}) {
  const estimate = calculate({
    area: project.area,
    tech: project.tech,
    floors: project.floors,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] overflow-y-auto bg-paper"
    >
      <div className="sticky top-0 z-10 border-b border-mist bg-paper">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-12">
          <p className="font-display text-sm font-bold uppercase tracking-[0.18em]">
            NORDHAUS · проект «{project.name}»
          </p>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="inline-flex items-center gap-2 border border-graphite px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-graphite hover:text-paper"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Закрыть
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-12 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-20">
        <div className="lg:col-span-7">
          <SafeImage
            src={photo(project.image, 1800, 1200)}
            alt={project.alt}
            className="h-[340px] w-full sm:h-[560px]"
          />
        </div>

        <div className="flex flex-col lg:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-terra-deep">
            {floorsLabel(project.floors)} · {TECH_LABEL[project.tech]}
          </p>
          <h2
            id="project-modal-title"
            className="mt-3 font-display text-5xl font-extrabold tracking-[-0.03em] sm:text-6xl"
          >
            {project.name}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">{project.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-px bg-mist">
            {[
              ["Площадь", `${project.area} м²`],
              ["Спальни", String(project.bedrooms)],
              ["Этажность", floorsLabel(project.floors)],
              ["Срок строительства", `≈ ${estimate.months} мес.`],
            ].map(([label, value]) => (
              <div key={label} className="bg-paper p-5">
                <dt className="text-xs uppercase tracking-[0.14em] text-ink-muted">{label}</dt>
                <dd className="mt-2 font-display text-2xl font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-10 font-display text-xl font-bold">В проекте</h3>
          <ul className="mt-4 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-base">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-terra-deep" aria-hidden="true" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t border-mist pt-8">
            <p className="text-sm text-ink-muted">Ориентировочная стоимость</p>
            <p className="mt-1 font-display text-4xl font-extrabold tabular-nums">
              {formatMln(estimate.total)}
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              ≈ {formatRub(estimate.perM2)} за м². Точная смета фиксируется в договоре.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button type="button" onClick={onCalc} className="btn-primary">
              Рассчитать для этого дома
            </button>
            <button type="button" onClick={onContact} className="btn-ghost">
              Обсудить проект
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onPreset }: ProjectsProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = PROJECTS.filter((p) => filter === "all" || p.floors === filter);
  const activeProject = PROJECTS.find((p) => p.id === openId) ?? null;

  useEffect(() => {
    if (!openId) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openId]);

  const goToContacts = () => {
    setOpenId(null);
    document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              number="02"
              label="Каталог проектов"
              title={
                <>
                  Проекты, которые
                  <br /> уже стоят на земле
                </>
              }
            />
          </Reveal>

          <div className="flex flex-col gap-4 lg:items-end">
            <div role="group" aria-label="Фильтр по этажности" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const pressed = filter === f.value;
                return (
                  <button
                    key={String(f.value)}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setFilter(f.value)}
                    className={`px-5 py-3.5 text-sm font-semibold transition-colors duration-300 ${
                      pressed
                        ? "bg-graphite text-paper"
                        : "border border-graphite text-graphite hover:bg-stone"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-ink-muted" aria-live="polite">
              Показано проектов: {visible.length} из {PROJECTS.length}
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-12">
          {visible.map((project, i) => {
            const row = Math.floor(i / 2);
            const pos = i % 2;
            const wide = (row + pos) % 2 === 0;
            return (
              <ProjectCard
                key={project.id}
                project={project}
                number={PROJECTS.indexOf(project) + 1}
                wide={wide}
                onOpen={() => setOpenId(project.id)}
                onCalc={() =>
                  onPreset({ area: project.area, tech: project.tech, floors: project.floors })
                }
              />
            );
          })}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setOpenId(null)}
          onContact={goToContacts}
          onCalc={() => {
            setOpenId(null);
            onPreset({
              area: activeProject.area,
              tech: activeProject.tech,
              floors: activeProject.floors,
            });
          }}
        />
      )}
    </section>
  );
}
