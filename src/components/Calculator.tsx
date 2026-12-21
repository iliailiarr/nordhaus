import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import {
  AREA_MAX,
  AREA_MIN,
  DEFAULT_CALC,
  FLOOR_OPTIONS,
  TECHS,
  TECH_LABEL,
  floorsLabel,
  formatMln,
  formatRub,
  type CalcInput,
  type CalcResult,
  type Floors,
  type TechId,
} from "../lib/pricing";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface CalculatorProps {
  value: CalcInput;
  result: CalcResult;
  onChange: (value: CalcInput) => void;
}

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <div className="border-t border-graphite-line pt-8">
      <div className="flex items-baseline gap-5">
        <span className="font-display text-sm font-bold tabular-nums text-terra-soft">{n}</span>
        <h3 className="font-display text-2xl font-bold sm:text-3xl">{title}</h3>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function ResultStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-paper p-5">
      <dt className="text-xs uppercase tracking-[0.12em] text-ink-muted">{label}</dt>
      <dd className="mt-2 font-display text-lg font-bold leading-snug tabular-nums">{value}</dd>
    </div>
  );
}

export default function Calculator({ value, result, onChange }: CalculatorProps) {
  const [draft, setDraft] = useState(String(value.area));

  useEffect(() => {
    setDraft(String(value.area));
  }, [value.area]);

  const handleDraft = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 4);
    setDraft(digits);
    const n = Number(digits);
    if (digits !== "" && n >= AREA_MIN && n <= AREA_MAX) {
      onChange({ ...value, area: n });
    }
  };

  const commitDraft = () => {
    const n = Number(draft);
    if (draft === "" || n < AREA_MIN || n > AREA_MAX) {
      setDraft(String(value.area));
    }
  };

  const techLabel = TECH_LABEL[value.tech];
  const maxShare = Math.max(...result.breakdown.map((b) => b.share));

  return (
    <section id="calculator" className="bg-graphite py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12">
        <Reveal>
          <SectionHeading
            light
            number="08"
            label="Калькулятор"
            title={
              <>
                Узнайте стоимость
                <br /> за минуту
              </>
            }
            text="Укажите площадь, технологию и этажность. Калькулятор считает предварительную смету по актуальным ценам NORDHAUS и показывает структуру расходов."
          />
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-14 lg:col-span-7">
            <Step n="Шаг 1" title="Площадь дома">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="flex items-baseline gap-3">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={draft}
                    onChange={(e) => handleDraft(e.target.value)}
                    onBlur={commitDraft}
                    aria-label="Площадь дома, м²"
                    aria-describedby="area-hint"
                    className="w-40 border-b-2 border-terra-soft bg-graphite font-display text-6xl font-extrabold tabular-nums text-paper outline-none transition-colors focus:border-paper sm:text-7xl"
                  />
                  <span className="font-display text-2xl font-bold sm:text-3xl">м²</span>
                </div>
                <p id="area-hint" className="text-sm text-graphite-soft">
                  Допустимо от {AREA_MIN} до {AREA_MAX} м²
                </p>
              </div>

              <input
                type="range"
                min={AREA_MIN}
                max={AREA_MAX}
                step={1}
                value={value.area}
                onChange={(e) => onChange({ ...value, area: Number(e.target.value) })}
                aria-label="Площадь дома, ползунок"
                className="mt-10 h-2 w-full cursor-pointer"
              />
              <div className="mt-3 flex justify-between text-xs tabular-nums text-graphite-soft">
                <span>{AREA_MIN} м²</span>
                <span>{AREA_MAX} м²</span>
              </div>
            </Step>

            <Step n="Шаг 2" title="Технология строительства">
              <div role="group" aria-label="Технология строительства" className="grid gap-3 sm:grid-cols-3">
                {TECHS.map((t) => {
                  const selected = value.tech === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onChange({ ...value, tech: t.id as TechId })}
                      className={`flex flex-col items-start gap-3 border p-5 text-left transition-colors duration-300 ${
                        selected
                          ? "border-terra-soft bg-terra-deep text-paper"
                          : "border-graphite-line text-paper hover:border-paper"
                      }`}
                    >
                      <span className="font-display text-lg font-bold leading-tight">{t.label}</span>
                      <span
                        className={`text-sm tabular-nums ${selected ? "text-paper" : "text-graphite-soft"}`}
                      >
                        от {formatRub(t.rate)}/м²
                      </span>
                    </button>
                  );
                })}
              </div>
            </Step>

            <Step n="Шаг 3" title="Этажность">
              <div role="group" aria-label="Этажность" className="grid gap-3 sm:grid-cols-3">
                {FLOOR_OPTIONS.map((f: Floors) => {
                  const selected = value.floors === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onChange({ ...value, floors: f })}
                      className={`border px-5 py-5 font-display text-xl font-bold transition-colors duration-300 ${
                        selected
                          ? "border-terra-soft bg-terra-deep text-paper"
                          : "border-graphite-line text-paper hover:border-paper"
                      }`}
                    >
                      {floorsLabel(f)}
                    </button>
                  );
                })}
              </div>
            </Step>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <div className="bg-stone p-8 text-graphite sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-terra-deep">
                Предварительная стоимость
              </p>
              <p
                aria-live="polite"
                className="mt-4 font-display text-6xl font-extrabold leading-none tabular-nums tracking-[-0.03em] sm:text-7xl"
              >
                {formatMln(result.total)}
              </p>
              <p className="mt-4 text-base text-ink-muted">
                Диапазон сметы: {formatMln(result.min)} — {formatMln(result.max)}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-px bg-mist">
                <ResultStat label="Цена за 1 м²" value={formatRub(result.perM2)} />
                <ResultStat label="Срок строительства" value={`≈ ${result.months} мес.`} />
                <ResultStat label="Площадь" value={`${value.area} м²`} />
                <ResultStat label="Конфигурация" value={`${techLabel}, ${floorsLabel(value.floors)}`} />
              </dl>

              <div className="mt-10">
                <p className="font-display text-lg font-bold">Структура сметы</p>
                <ul className="mt-5 space-y-5">
                  {result.breakdown.map((b) => (
                    <li key={b.label}>
                      <div className="flex items-baseline justify-between gap-4 text-sm">
                        <span>
                          {b.label} <span className="text-ink-muted">· {b.share}%</span>
                        </span>
                        <span className="font-semibold tabular-nums">{formatRub(b.amount)}</span>
                      </div>
                      <div className="mt-2 h-2 bg-mist" aria-hidden="true">
                        <div
                          className="h-full bg-terra-deep transition-[width] duration-700"
                          style={{ width: `${(b.share / maxShare) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-10 text-sm leading-relaxed text-ink-muted">
                Расчёт предварительный и носит ориентировочный характер. Точная смета формируется после
                проекта и фиксируется в договоре.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href="#contacts" className="btn-primary">
                  Оставить заявку
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onChange(DEFAULT_CALC)}
                  className="btn-ghost"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Сбросить
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
