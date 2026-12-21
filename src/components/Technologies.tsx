import { useState } from "react";
import { BrickWall, Boxes, Check, Frame, type LucideIcon } from "lucide-react";
import { TECH_DETAILS, photo } from "../data/site";
import type { TechId } from "../lib/pricing";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

const ICONS: Record<TechId, LucideIcon> = {
  gazobeton: Boxes,
  keramika: BrickWall,
  karkas: Frame,
};

export default function Technologies() {
  const [index, setIndex] = useState(0);
  const tech = TECH_DETAILS[index];
  const TabIcon = ICONS[tech.id];

  return (
    <section id="technologies" className="bg-graphite py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12">
        <Reveal>
          <SectionHeading
            light
            number="03"
            label="Технологии"
            title={
              <>
                Материал определяет
                <br /> характер дома
              </>
            }
            text="Три проверенных способа возведения стен. Мы подбираем технологию под участок, бюджет и архитектуру, а не наоборот."
          />
        </Reveal>

        <div
          role="tablist"
          aria-label="Технологии строительства"
          className="mt-16 grid gap-2 sm:grid-cols-3 sm:gap-6"
        >
          {TECH_DETAILS.map((t, i) => {
            const selected = i === index;
            const Icon = ICONS[t.id];
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tech-tab-${t.id}`}
                aria-selected={selected}
                aria-controls="tech-panel"
                onClick={() => setIndex(i)}
                className={`flex items-center justify-between gap-4 border-b-2 px-1 pb-5 pt-3 text-left transition-colors duration-300 ${
                  selected
                    ? "border-terra-soft text-paper"
                    : "border-graphite-line text-graphite-soft hover:text-paper"
                }`}
              >
                <span className="font-display text-xl font-bold sm:text-2xl">{t.tab}</span>
                <Icon className="h-6 w-6 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div
          key={tech.id}
          role="tabpanel"
          id="tech-panel"
          aria-labelledby={`tech-tab-${tech.id}`}
          className="fade-in mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-6">
            <SafeImage
              src={photo(tech.image, 1400, 1300)}
              alt={`Строительство дома: ${tech.title.toLowerCase()}`}
              className="h-[400px] w-full sm:h-[600px]"
            />
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-center gap-4 text-terra-soft">
              <TabIcon className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-sm font-semibold uppercase tracking-[0.16em]">Технология</span>
            </div>
            <h3 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-[-0.03em] sm:text-5xl">
              {tech.title}
            </h3>
            <p className="mt-6 text-lg leading-relaxed text-graphite-soft">{tech.lead}</p>

            <dl className="mt-10 grid grid-cols-2 gap-px bg-graphite-line">
              {tech.specs.map((s) => (
                <div key={s.label} className="bg-graphite p-5">
                  <dt className="text-xs uppercase tracking-[0.12em] text-graphite-soft">{s.label}</dt>
                  <dd className="mt-2 font-display text-xl font-bold leading-snug tabular-nums sm:text-2xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-10 space-y-4">
              {tech.pros.map((p) => (
                <li key={p} className="flex gap-3 text-base leading-relaxed">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-terra-soft" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 bg-paper p-6 text-graphite sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terra-deep">
                Подходит для
              </p>
              <p className="mt-3 text-base leading-relaxed">{tech.bestFor}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
