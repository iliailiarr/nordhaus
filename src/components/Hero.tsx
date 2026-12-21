import { ArrowRight } from "lucide-react";
import SafeImage from "./SafeImage";
import { HERO_IMAGE, photo } from "../data/site";

const STATS = [
  { value: "14", label: "лет на рынке" },
  { value: "186", label: "домов построено" },
  { value: "10", label: "лет гарантии" },
];

export default function Hero() {
  return (
    <section id="top" className="bg-stone">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        <div className="flex flex-col justify-center px-5 pb-14 pt-14 sm:px-10 sm:pt-20 lg:col-span-5 lg:py-24 lg:pl-12 lg:pr-12 xl:pl-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-terra-deep">
            Загородное строительство · Москва и Московская область
          </p>

          <h1 className="mt-8 font-display text-[3.4rem] font-extrabold leading-[0.92] tracking-[-0.045em] text-graphite sm:text-8xl lg:text-[4.6rem] xl:text-[5.6rem]">
            Дома, в&nbsp;которых хочется остаться
          </h1>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-muted">
            NORDHAUS проектирует и строит современные загородные дома под ключ: от первого эскиза до
            ключей и гарантии 10 лет. Смета фиксируется в договоре с первого дня.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#calculator" className="btn-primary">
              Рассчитать стоимость
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href="#projects" className="btn-ghost">
              Смотреть проекты
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-mist pt-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <span className="block font-display text-4xl font-extrabold tabular-nums text-graphite sm:text-5xl">
                  {s.value}
                </span>
                <span className="mt-2 block text-sm leading-snug text-ink-muted">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <SafeImage
            src={photo(HERO_IMAGE, 1800, 1400)}
            alt="Современный загородный дом с панорамными окнами на фоне зелени"
            loading="eager"
            className="h-[460px] w-full sm:h-[620px] lg:absolute lg:inset-0 lg:h-full"
          />
          <div className="absolute bottom-0 left-0 bg-graphite px-6 py-5 text-paper sm:px-8 sm:py-6">
            <p className="text-xs uppercase tracking-[0.16em] text-graphite-soft">Объект «Сосна»</p>
            <p className="mt-1 font-display text-lg font-bold">124 м² · 1 этаж · каркас</p>
          </div>
        </div>
      </div>
    </section>
  );
}
