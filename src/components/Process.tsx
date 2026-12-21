import { STAGES, photo } from "../data/site";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section id="process" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SafeImage
              src={photo(209266, 1100, 1300)}
              alt="Двухэтажный деревянный дом на стадии строительства"
              className="h-[420px] w-full sm:h-[560px] lg:h-[640px]"
            />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-ink-muted">
              Каждый этап заканчивается приёмкой с фото и подписанным актом. Вы всегда знаете, что
              сделано и что будет дальше.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading
              number="05"
              label="Этапы строительства"
              title={
                <>
                  От участка
                  <br /> до ключей
                </>
              }
            />
          </Reveal>

          <ol className="mt-16">
            {STAGES.map((stage, i) => (
              <li key={stage.title} className="border-t border-graphite">
                <Reveal delay={i * 60}>
                  <div className="grid grid-cols-[auto_1fr] gap-x-6 py-10 sm:gap-x-10">
                    <span className="font-display text-5xl font-extrabold leading-none tabular-nums text-terra-deep sm:text-6xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.01em] sm:text-3xl">
                        {stage.title}
                      </h3>
                      <p className="mt-3 inline-block border border-graphite px-3 py-1 text-sm font-semibold">
                        {stage.duration}
                      </p>
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
                        {stage.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="border-t border-graphite" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
