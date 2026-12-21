import { PRICE_ROWS, photo } from "../data/site";
import { calculate, floorsLabel, formatMln, TECHS } from "../lib/pricing";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

export default function Prices() {
  return (
    <section id="prices" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <Reveal className="lg:col-span-4">
          <SafeImage
            src={photo(8146214, 1000, 1300)}
            alt="Светлая просторная комната с деревянным полом и большими окнами"
            className="h-[360px] w-full sm:h-[480px] lg:h-[620px]"
          />
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal>
            <SectionHeading
              number="07"
              label="Ориентировочные цены"
              title={
                <>
                  Сколько стоит
                  <br /> дом вашей мечты
                </>
              }
              text="Цены за дом под ключ с базовой отделкой в Московской области. Участок, подключение коммуникаций и ландшафт в расчёт не входят."
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-14 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <caption className="sr-only">Ориентировочная стоимость домов по технологиям</caption>
                <thead>
                  <tr className="border-b border-graphite">
                    <th scope="col" className="pb-5 pr-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Тип дома
                    </th>
                    {TECHS.map((t) => (
                      <th
                        key={t.id}
                        scope="col"
                        className="pb-5 pr-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink-muted"
                      >
                        {t.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PRICE_ROWS.map((row) => (
                    <tr key={row.label} className="border-b border-mist">
                      <th scope="row" className="py-6 pr-4 align-top">
                        <span className="block font-display text-lg font-bold">{row.label}</span>
                        <span className="mt-1 block text-sm font-normal text-ink-muted">
                          {row.area} м² · {floorsLabel(row.floors)}
                        </span>
                      </th>
                      {TECHS.map((t) => {
                        const result = calculate({ area: row.area, tech: t.id, floors: row.floors });
                        return (
                          <td key={t.id} className="py-6 pr-4 align-top">
                            <span className="block font-display text-xl font-bold tabular-nums">
                              {formatMln(result.total)}
                            </span>
                            <span className="mt-1 block text-sm text-ink-muted tabular-nums">
                              ≈ {new Intl.NumberFormat("ru-RU").format(result.perM2)} ₽/м²
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-muted">
              Точную стоимость рассчитывает калькулятор ниже или инженер после выезда на участок. Смета
              фиксируется в договоре и не меняется без вашего письменного согласия.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
