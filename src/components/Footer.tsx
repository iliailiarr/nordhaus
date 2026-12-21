import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, NAV_ITEMS } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-graphite text-paper">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 sm:px-10 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <a href="#top" className="inline-flex items-center gap-3" aria-label="NORDHAUS — в начало страницы">
            <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
              <rect x="0" y="0" width="40" height="40" fill="#FAFAF7" />
              <path d="M8 27 L20 11 L32 27" fill="none" stroke="#BC6748" strokeWidth="3" />
              <rect x="16" y="23" width="8" height="9" fill="#242724" />
            </svg>
            <span className="font-display text-2xl font-extrabold tracking-[0.2em]">NORDHAUS</span>
          </a>
          <p className="mt-8 max-w-md font-display text-3xl font-bold leading-tight tracking-[-0.02em]">
            Дома, в которых хочется остаться.
          </p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-graphite-soft">
            Проектируем и строим современные загородные дома под ключ в Москве и Московской области.
          </p>
        </div>

        <nav aria-label="Разделы сайта" className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terra-soft">Разделы</p>
          <ul className="mt-6 space-y-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-lg transition-colors hover:text-terra-soft">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terra-soft">Контакты</p>
          <ul className="mt-6 space-y-5 text-base">
            <li>
              <a href={`tel:${CONTACT.phoneHref}`} className="flex items-center gap-3 hover:text-terra-soft">
                <Phone className="h-4 w-4 text-terra-soft" aria-hidden="true" />
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-terra-soft">
                <Mail className="h-4 w-4 text-terra-soft" aria-hidden="true" />
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-3 text-graphite-soft">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-terra-soft" aria-hidden="true" />
              <span>{CONTACT.address}</span>
            </li>
          </ul>
          <a
            href="#top"
            className="btn-outline-light mt-10 !px-5 !py-3.5 text-sm"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Наверх
          </a>
        </div>
      </div>

      <div className="border-t border-graphite-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-6 text-sm text-graphite-soft sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
          <p>© {year} NORDHAUS. Строительство загородных домов под ключ.</p>
          <p>Работаем по договору с фиксированной сметой</p>
        </div>
      </div>
    </footer>
  );
}
