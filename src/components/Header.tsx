import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/site";

interface HeaderProps {
  activeId: string | null;
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="NORDHAUS — в начало страницы">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="0" y="0" width="40" height="40" fill="#242724" />
        <path d="M8 27 L20 11 L32 27" fill="none" stroke="#BC6748" strokeWidth="3" />
        <rect x="16" y="23" width="8" height="9" fill="#FAFAF7" />
      </svg>
      <span className="font-display text-xl font-extrabold tracking-[0.2em]">NORDHAUS</span>
    </a>
  );
}

export default function Header({ activeId }: HeaderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-mist bg-paper">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-12">
        <Logo />

        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = item.sections.includes(activeId ?? "");
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative py-2 text-[15px] font-medium transition-colors duration-300 ${
                      isActive ? "text-graphite" : "text-ink-muted hover:text-graphite"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-terracotta transition-transform duration-500 ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#contacts" className="btn-primary hidden !py-3.5 lg:inline-flex">
            Обсудить проект
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="flex h-12 w-12 items-center justify-center border border-graphite text-graphite lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-mist bg-paper lg:hidden">
          <nav aria-label="Мобильная навигация" className="mx-auto max-w-[1440px] px-5 py-6 sm:px-10">
            <ul className="divide-y divide-mist">
              {NAV_ITEMS.map((item) => {
                const isActive = item.sections.includes(activeId ?? "");
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={close}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between py-5 font-display text-2xl font-bold ${
                        isActive ? "text-terra-deep" : "text-graphite"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full bg-terracotta transition-opacity ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
            <a href="#contacts" onClick={close} className="btn-primary mt-6 w-full">
              Обсудить проект
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
