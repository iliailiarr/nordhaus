import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { REVIEWS, photo } from "../data/site";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const count = REVIEWS.length;
  const review = REVIEWS[index];

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <section id="reviews" className="bg-stone py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <Reveal className="lg:col-span-5">
          <SafeImage
            src={photo(12715584, 1000, 1250)}
            alt="Просторная гостиная с открытой планировкой и естественным светом"
            className="h-[420px] w-full lg:h-[680px]"
          />
        </Reveal>

        <div className="flex flex-col lg:col-span-7">
          <Reveal>
            <SectionHeading
              number="09"
              label="Отзывы клиентов"
              title={
                <>
                  Слова тех, кто уже
                  <br /> живёт в своём доме
                </>
              }
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-12 flex flex-wrap items-center gap-6 border-b border-graphite pb-10">
              <p className="font-display text-7xl font-extrabold leading-none tabular-nums tracking-[-0.04em]">
                4,8
              </p>
              <div>
                <div className="flex gap-1" aria-label="Средняя оценка 4,8 из 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < 5 ? "fill-terra-deep text-terra-deep" : "text-mist"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-2 text-sm text-ink-muted">Средняя оценка клиентов по 186 домам</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 flex flex-1 flex-col justify-between gap-12">
            <div aria-live="polite">
              <Quote className="h-12 w-12 text-terra-deep" strokeWidth={1.4} aria-hidden="true" />
              <div key={review.name} className="fade-in mt-6">
                <blockquote>
                  <p className="font-display text-2xl font-medium leading-snug tracking-[-0.01em] sm:text-3xl">
                    «{review.text}»
                  </p>
                </blockquote>
                <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="font-display text-xl font-bold">{review.name}</p>
                    <p className="mt-1 text-sm text-ink-muted">{review.project}</p>
                  </div>
                  <div className="flex gap-1" aria-label={`Оценка ${review.rating} из 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? "fill-terra-deep text-terra-deep" : "text-mist"
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-graphite pt-8">
              <div className="flex items-center gap-2" role="group" aria-label="Выбор отзыва">
                {REVIEWS.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Отзыв ${i + 1}: ${r.name}`}
                    aria-current={i === index ? "true" : undefined}
                    className="flex h-8 w-8 items-center justify-center"
                  >
                    <span
                      className={`block h-1.5 transition-all duration-500 ${
                        i === index ? "w-8 bg-terra-deep" : "w-4 bg-mist hover:bg-graphite"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-4 font-display text-sm font-bold tabular-nums text-ink-muted">
                  {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Предыдущий отзыв"
                  className="flex h-14 w-14 items-center justify-center border border-graphite transition-colors hover:bg-graphite hover:text-paper"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Следующий отзыв"
                  className="flex h-14 w-14 items-center justify-center border border-graphite transition-colors hover:bg-graphite hover:text-paper"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
