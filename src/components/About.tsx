import { TEAM, photo } from "../data/site";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

const STATS = [
  { value: "14", label: "лет на рынке загородного строительства" },
  { value: "186", label: "домов сдано в Москве и области" },
  { value: "98%", label: "клиентов рекомендуют NORDHAUS" },
  { value: "24", label: "специалиста в штате: архитекторы, инженеры, прорабы" },
];

const PRINCIPLES = [
  "Сначала проект, потом смета, потом стройка. Порядок не меняется.",
  "Один руководитель проекта отвечает за сроки, бюджет и результат.",
  "Материалы выбираем так, как выбрали бы для собственного дома.",
];

export default function About() {
  return (
    <section id="about" className="bg-stone">
      <div className="grid lg:grid-cols-12">
        <div className="relative min-h-[460px] lg:col-span-6">
          <div className="relative h-full min-h-[460px] lg:sticky lg:top-[72px] lg:h-[calc(100svh-72px)]">
            <SafeImage
              src={photo(5582590, 1400, 1500)}
              alt="Архитекторы NORDHAUS обсуждают планы будущего дома"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center px-5 py-24 sm:px-10 lg:col-span-6 lg:px-16 lg:py-32 xl:px-20">
          <Reveal>
            <SectionHeading
              number="06"
              label="О компании"
              title={
                <>
                  Архитекторы и строители
                  <br /> в одной команде
                </>
              }
            />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-muted">
              Мы начинаем не с участка, а с человека: как вы живёте, сколько гостей принимаете и что
              хотите видеть из окна. Архитектурное бюро и строительная команда работают в одном
              контуре, поэтому чертёж совпадает с тем, что появляется на участке.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="mt-10 space-y-4">
              {PRINCIPLES.map((p, i) => (
                <li key={p} className="grid grid-cols-[auto_1fr] gap-4 text-base leading-relaxed">
                  <span className="font-display font-bold tabular-nums text-terra-deep">0{i + 1}</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <dl className="mt-14 grid grid-cols-2 gap-px bg-mist">
              {STATS.map((s) => (
                <div key={s.label} className="bg-stone p-6 sm:p-8">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl font-extrabold tabular-nums sm:text-5xl">
                      {s.value}
                    </span>
                    <span className="mt-2 block text-sm leading-snug text-ink-muted">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={200}>
            <h3 className="mt-16 font-display text-2xl font-bold">Руководство и ключевые специалисты</h3>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2">
              {TEAM.map((m) => (
                <li key={m.name} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center bg-graphite font-display text-lg font-bold text-paper"
                  >
                    {m.initials}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold leading-tight">{m.name}</p>
                    <p className="mt-1 text-sm text-ink-muted">{m.role}</p>
                    <p className="mt-1 text-sm font-semibold text-terra-deep">{m.exp}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
