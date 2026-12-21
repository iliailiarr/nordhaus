import { Award, ClipboardCheck, FileText, Hammer, type LucideIcon } from "lucide-react";
import { ADVANTAGES } from "../data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ICONS: LucideIcon[] = [Hammer, FileText, ClipboardCheck, Award];

export default function Advantages() {
  return (
    <section id="services" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            number="01"
            label="Преимущества"
            title={
              <>
                Строим под ключ <br className="hidden xl:block" />и отвечаем
                за&nbsp;результат
              </>
            }
            text="Мы берём на себя весь путь: архитектуру, смету, стройку и гарантию. Вам не нужно собирать команду подрядчиков и следить за каждым их шагом."
          />
        </Reveal>

        <div className="grid gap-px bg-mist sm:grid-cols-2 lg:col-span-7">
          {ADVANTAGES.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={item.title} delay={i * 80} className="h-full">
                <article className="flex h-full flex-col bg-paper p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold tabular-nums text-terra-deep">
                      0{i + 1}
                    </span>
                    <Icon className="h-7 w-7 text-graphite" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="mt-16 font-display text-2xl font-bold leading-tight tracking-[-0.01em] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
