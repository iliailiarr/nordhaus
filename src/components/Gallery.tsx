import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY, photo, type GalleryItem } from "../data/site";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

/* Асимметричная сетка: 7/5 и 4/4/4, первый объект занимает две строки. */
const LAYOUT = [
  "md:col-span-7 md:row-span-2 md:h-[656px]",
  "md:col-span-5 md:h-[320px]",
  "md:col-span-5 md:h-[320px]",
  "md:col-span-4 md:h-[320px]",
  "md:col-span-4 md:h-[320px]",
  "md:col-span-4 md:h-[320px]",
];

function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = items[index];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Фото: ${item.title}`}
      className="fixed inset-0 z-[70] flex flex-col bg-graphite text-paper"
    >
      <div className="flex h-[72px] shrink-0 items-center justify-between px-5 sm:px-10">
        <p className="font-display text-sm font-bold uppercase tracking-[0.16em]">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="inline-flex items-center gap-2 border border-paper px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-paper hover:text-graphite"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Закрыть
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center gap-3 px-3 sm:gap-8 sm:px-10">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Предыдущее фото"
          className="flex h-12 w-12 shrink-0 items-center justify-center border border-paper transition-colors hover:bg-paper hover:text-graphite"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>

        <div className="flex h-full min-h-0 flex-1 items-center justify-center">
          <SafeImage
            src={photo(item.image, 2000, 1400)}
            alt={item.alt}
            fit="contain"
            loading="eager"
            className="max-h-full w-full"
          />
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Следующее фото"
          className="flex h-12 w-12 shrink-0 items-center justify-center border border-paper transition-colors hover:bg-paper hover:text-graphite"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="flex shrink-0 flex-col gap-1 px-5 py-6 sm:px-10">
        <p className="font-display text-2xl font-bold">{item.title}</p>
        <p className="text-sm text-graphite-soft">
          {item.place} · {item.year} · {item.area} м²
        </p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const count = GALLERY.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + count) % count)),
    [count],
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % count)),
    [count],
  );

  return (
    <section id="gallery" className="bg-stone py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              number="04"
              label="Галерея объектов"
              title={
                <>
                  Реализованные
                  <br /> дома
                </>
              }
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-lg leading-relaxed text-ink-muted">
              Фотографии сданных объектов в Московской области. Нажмите на снимок, чтобы открыть его
              на весь экран.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12">
          {GALLERY.map((item, i) => (
            <Reveal
              key={item.id}
              delay={(i % 3) * 90}
              className={`${i === 0 ? "h-[440px] sm:col-span-2" : "h-[360px]"} ${LAYOUT[i]}`}
            >
              <figure className="group flex h-full flex-col bg-paper">
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Открыть фото: ${item.title}`}
                  className="relative min-h-0 flex-1 overflow-hidden"
                >
                  <SafeImage
                    src={photo(item.image, i === 0 ? 1600 : 1000, i === 0 ? 1300 : 700)}
                    alt={item.alt}
                    className="absolute inset-0 h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </button>
                <figcaption className="flex shrink-0 items-center justify-between gap-4 px-5 py-4">
                  <span className="font-display text-lg font-bold">{item.title}</span>
                  <span className="text-sm text-ink-muted">
                    {item.place}, {item.area} м²
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox items={GALLERY} index={openIndex} onClose={close} onPrev={prev} onNext={next} />
      )}
    </section>
  );
}
