import { useState, type FormEvent, type ReactNode } from "react";
import { Check, Clock, Copy, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "../data/site";
import {
  TECHS,
  TECH_LABEL,
  floorsLabel,
  formatMln,
  type CalcInput,
  type CalcResult,
  type TechId,
} from "../lib/pricing";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type FieldName = "name" | "phone" | "email" | "area" | "tech" | "message" | "consent";

interface FormValues {
  name: string;
  phone: string;
  email: string;
  area: string;
  tech: TechId | "";
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = ["name", "phone", "email", "area", "tech", "message", "consent"];
const MESSAGE_LIMIT = 500;

const idOf = (field: FieldName) => `contact-${field}`;

function validate(v: FormValues): FormErrors {
  const errors: FormErrors = {};

  const name = v.name.trim();
  if (!name) {
    errors.name = "Укажите, как к вам обращаться";
  } else if (name.length < 2 || !/^[A-Za-zА-Яа-яЁё\s-]+$/.test(name)) {
    errors.name = "Имя — не менее 2 букв, без цифр и знаков";
  }

  const digits = v.phone.replace(/\D/g, "");
  if (!digits) {
    errors.phone = "Укажите номер телефона";
  } else if (digits.length !== 11 || !/^[78]/.test(digits)) {
    errors.phone = "Введите номер полностью, например +7 900 000-00-00";
  }

  const email = v.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Проверьте адрес почты, например name@mail.ru";
  }

  if (v.area.trim()) {
    const area = Number(v.area.replace(",", "."));
    if (!Number.isFinite(area) || area < 30 || area > 1000) {
      errors.area = "Площадь — число от 30 до 1000 м²";
    }
  }

  if (v.message.length > MESSAGE_LIMIT) {
    errors.message = `Не более ${MESSAGE_LIMIT} символов`;
  }

  if (!v.consent) {
    errors.consent = "Без согласия мы не сможем связаться с вами по заявке";
  }

  return errors;
}

function buildRequestText(values: FormValues, calc: CalcInput | null, result: CalcResult | null): string {
  const lines = [
    "Заявка с сайта NORDHAUS",
    "",
    `Имя: ${values.name.trim()}`,
    `Телефон: ${values.phone.trim()}`,
  ];
  if (values.email.trim()) lines.push(`Email: ${values.email.trim()}`);
  if (values.area.trim()) lines.push(`Площадь дома: ${values.area.trim()} м²`);
  lines.push(`Технология: ${values.tech ? TECH_LABEL[values.tech] : "пока не решили"}`);
  if (values.message.trim()) {
    lines.push("", "Комментарий:", values.message.trim());
  }

  if (calc && result) {
    lines.push(
      "",
      "Расчёт калькулятора на сайте:",
      `Площадь: ${calc.area} м², ${TECH_LABEL[calc.tech]}, ${floorsLabel(calc.floors)}`,
      `Ориентировочная стоимость: ${formatMln(result.total)} (диапазон ${formatMln(result.min)} — ${formatMln(result.max)})`,
    );
  }

  return lines.join("\n");
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-display text-base font-bold">
        {label}
      </label>
      <div className="mt-3">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-terra-deep">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-sm text-ink-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

const inputClass = (invalid: boolean) =>
  `w-full border bg-paper px-4 py-4 text-base text-graphite outline-none transition-colors placeholder:text-ink-muted focus:border-terra-deep focus:shadow-[0_0_0_1px_var(--color-terra-deep)] ${
    invalid ? "border-terra-deep" : "border-graphite"
  }`;

interface ContactProps {
  calc: CalcInput;
  result: CalcResult;
}

export default function Contact({ calc, result }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    area: String(calc.area),
    tech: calc.tech,
    message: "",
    consent: false,
  });
  const [withCalc, setWithCalc] = useState(true);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [request, setRequest] = useState<{ mailto: string; text: string } | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "done" | "failed">("idle");

  const errors = validate(values);
  const errorFor = (field: FieldName) => (attempted || touched[field] ? errors[field] : undefined);

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const touch = (field: FieldName) => setTouched((prev) => ({ ...prev, [field]: true }));

  const resetForm = () => {
    setValues({
      name: "",
      phone: "",
      email: "",
      area: String(calc.area),
      tech: calc.tech,
      message: "",
      consent: false,
    });
    setTouched({});
    setAttempted(false);
    setRequest(null);
    setCopyState("idle");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);

    const current = validate(values);
    const firstInvalid = FIELD_ORDER.find((field) => current[field]);
    if (firstInvalid) {
      document.getElementById(idOf(firstInvalid))?.focus();
      return;
    }

    const text = buildRequestText(values, withCalc ? calc : null, withCalc ? result : null);
    const subject = `Заявка с сайта NORDHAUS: ${values.name.trim()}`;
    const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    setCopyState("idle");
    setRequest({ mailto, text });
  };

  const copyText = async () => {
    if (!request) return;
    try {
      await navigator.clipboard.writeText(request.text);
      setCopyState("done");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <section id="contacts" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading
              number="10"
              label="Контакты"
              title={
                <>
                  Обсудим ваш
                  <br /> участок
                </>
              }
              text="Оставьте заявку или приезжайте в офис. Покажем материалы объектов, разберём участок и бюджет без обязательств."
            />
          </Reveal>

          <Reveal delay={100}>
            <ul className="mt-12 divide-y divide-mist border-y border-mist">
              <li>
                <a
                  href={`tel:${CONTACT.phoneHref}`}
                  className="flex items-start gap-5 py-6 transition-colors hover:text-terra-deep"
                >
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-terra-deep" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-ink-muted">Телефон</span>
                    <span className="mt-1 block font-display text-2xl font-bold tabular-nums">
                      {CONTACT.phone}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-5 py-6 transition-colors hover:text-terra-deep"
                >
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-terra-deep" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-ink-muted">Почта</span>
                    <span className="mt-1 block font-display text-2xl font-bold">{CONTACT.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-5 py-6">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-terra-deep" aria-hidden="true" />
                <span>
                  <span className="block text-sm text-ink-muted">Офис</span>
                  <span className="mt-1 block text-lg font-semibold leading-snug">{CONTACT.address}</span>
                </span>
              </li>
              <li className="flex items-start gap-5 py-6">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-terra-deep" aria-hidden="true" />
                <span>
                  <span className="block text-sm text-ink-muted">Часы работы</span>
                  <span className="mt-1 block text-lg font-semibold">{CONTACT.hours}</span>
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-10 h-[340px] w-full border border-mist bg-stone">
              <iframe
                title="Карта: офис NORDHAUS на Пресненской набережной в Москве"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=37.5178%2C55.7407%2C37.5618%2C55.7587&layer=mapnik&marker=${CONTACT.mapLat}%2C${CONTACT.mapLon}`}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={`https://www.openstreetmap.org/?mlat=${CONTACT.mapLat}&mlon=${CONTACT.mapLon}#map=16/${CONTACT.mapLat}/${CONTACT.mapLon}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-semibold underline underline-offset-4 hover:text-terra-deep"
            >
              Открыть карту в новом окне
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="bg-stone p-6 sm:p-10">
              {request ? (
                <div role="status" className="fade-in">
                  <span className="flex h-14 w-14 items-center justify-center bg-graphite text-paper">
                    <Check className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-8 font-display text-3xl font-extrabold tracking-[-0.02em]">
                    Заявка подготовлена
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">
                    Сайт не отправляет данные на сторонний сервер. Чтобы заявка дошла до нас, откройте
                    письмо в почтовой программе, скопируйте текст или позвоните по телефону.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href={request.mailto} className="btn-primary">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                      Открыть письмо
                    </a>
                    <button type="button" onClick={copyText} className="btn-ghost">
                      <Copy className="h-5 w-5" aria-hidden="true" />
                      {copyState === "done" ? "Текст скопирован" : "Скопировать текст"}
                    </button>
                  </div>
                  {copyState === "failed" && (
                    <p className="mt-3 text-sm font-semibold text-terra-deep">
                      Не удалось скопировать автоматически. Выделите текст ниже и скопируйте вручную.
                    </p>
                  )}

                  <label htmlFor="request-text" className="mt-10 block font-display text-base font-bold">
                    Текст заявки
                  </label>
                  <textarea
                    id="request-text"
                    readOnly
                    rows={11}
                    value={request.text}
                    className="mt-3 w-full resize-y border border-graphite bg-paper p-4 text-sm leading-relaxed text-graphite outline-none"
                  />

                  <div className="mt-8 flex flex-col gap-4 border-t border-graphite pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <a
                      href={`tel:${CONTACT.phoneHref}`}
                      className="inline-flex items-center gap-3 font-display text-xl font-bold hover:text-terra-deep"
                    >
                      <Phone className="h-5 w-5 text-terra-deep" aria-hidden="true" />
                      {CONTACT.phone}
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-left text-sm font-semibold underline underline-offset-4 hover:text-terra-deep"
                    >
                      Заполнить новую заявку
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-8">
                  <div>
                    <h3 className="font-display text-3xl font-extrabold tracking-[-0.02em]">
                      Оставить заявку
                    </h3>
                    <p className="mt-3 text-base text-ink-muted">
                      Поля со звёздочкой обязательны. Перезвоним в течение рабочего дня.
                    </p>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2">
                    <Field id={idOf("name")} label="Имя *" error={errorFor("name")}>
                      <input
                        id={idOf("name")}
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => update("name", e.target.value)}
                        onBlur={() => touch("name")}
                        placeholder="Анна"
                        aria-invalid={Boolean(errorFor("name"))}
                        aria-describedby={errorFor("name") ? `${idOf("name")}-error` : undefined}
                        className={inputClass(Boolean(errorFor("name")))}
                      />
                    </Field>

                    <Field
                      id={idOf("phone")}
                      label="Телефон *"
                      error={errorFor("phone")}
                      hint="В формате +7 900 000-00-00"
                    >
                      <input
                        id={idOf("phone")}
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        onBlur={() => touch("phone")}
                        placeholder="+7 900 000-00-00"
                        aria-invalid={Boolean(errorFor("phone"))}
                        aria-describedby={
                          errorFor("phone") ? `${idOf("phone")}-error` : `${idOf("phone")}-hint`
                        }
                        className={inputClass(Boolean(errorFor("phone")))}
                      />
                    </Field>

                    <Field id={idOf("email")} label="Email" error={errorFor("email")} hint="Необязательно">
                      <input
                        id={idOf("email")}
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => update("email", e.target.value)}
                        onBlur={() => touch("email")}
                        placeholder="name@mail.ru"
                        aria-invalid={Boolean(errorFor("email"))}
                        aria-describedby={errorFor("email") ? `${idOf("email")}-error` : undefined}
                        className={inputClass(Boolean(errorFor("email")))}
                      />
                    </Field>

                    <Field
                      id={idOf("area")}
                      label="Площадь дома, м²"
                      error={errorFor("area")}
                      hint="Можно оставить пустым"
                    >
                      <input
                        id={idOf("area")}
                        type="text"
                        inputMode="numeric"
                        value={values.area}
                        onChange={(e) => update("area", e.target.value)}
                        onBlur={() => touch("area")}
                        placeholder="120"
                        aria-invalid={Boolean(errorFor("area"))}
                        aria-describedby={errorFor("area") ? `${idOf("area")}-error` : undefined}
                        className={inputClass(Boolean(errorFor("area")))}
                      />
                    </Field>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2">
                    <Field id={idOf("tech")} label="Технология">
                      <select
                        id={idOf("tech")}
                        value={values.tech}
                        onChange={(e) => update("tech", e.target.value as TechId | "")}
                        className={`${inputClass(false)} appearance-none`}
                      >
                        <option value="">Пока не решили</option>
                        {TECHS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <div className="flex flex-col justify-end">
                      <button
                        type="button"
                        onClick={() => setValues((v) => ({ ...v, area: String(calc.area), tech: calc.tech }))}
                        className="btn-ghost w-full"
                      >
                        Подставить из калькулятора
                      </button>
                    </div>
                  </div>

                  <Field
                    id={idOf("message")}
                    label="Комментарий"
                    error={errorFor("message")}
                    hint={`${values.message.length} / ${MESSAGE_LIMIT} символов. Например: где участок и когда планируете начать`}
                  >
                    <textarea
                      id={idOf("message")}
                      rows={4}
                      value={values.message}
                      onChange={(e) => update("message", e.target.value)}
                      onBlur={() => touch("message")}
                      aria-invalid={Boolean(errorFor("message"))}
                      aria-describedby={`${idOf("message")}-hint`}
                      className={`${inputClass(Boolean(errorFor("message")))} resize-y`}
                    />
                  </Field>

                  <div className="space-y-5 border-t border-graphite pt-8">
                    <label htmlFor="contact-calc" className="flex cursor-pointer items-start gap-4">
                      <input
                        id="contact-calc"
                        type="checkbox"
                        checked={withCalc}
                        onChange={(e) => setWithCalc(e.target.checked)}
                        className="mt-1 h-5 w-5 shrink-0 accent-terra-deep"
                      />
                      <span className="text-base leading-relaxed">
                        Приложить расчёт калькулятора:{" "}
                        <span className="font-semibold">
                          {calc.area} м², {TECH_LABEL[calc.tech]}, {floorsLabel(calc.floors)}, ≈{" "}
                          {formatMln(result.total)}
                        </span>
                      </span>
                    </label>

                    <div>
                      <label htmlFor={idOf("consent")} className="flex cursor-pointer items-start gap-4">
                        <input
                          id={idOf("consent")}
                          type="checkbox"
                          checked={values.consent}
                          onChange={(e) => {
                            update("consent", e.target.checked);
                            touch("consent");
                          }}
                          aria-invalid={Boolean(errorFor("consent"))}
                          aria-describedby={errorFor("consent") ? `${idOf("consent")}-error` : undefined}
                          className="mt-1 h-5 w-5 shrink-0 accent-terra-deep"
                        />
                        <span className="text-base leading-relaxed">
                          Согласен на обработку персональных данных для связи по заявке *
                        </span>
                      </label>
                      {errorFor("consent") && (
                        <p
                          id={`${idOf("consent")}-error`}
                          role="alert"
                          className="mt-2 pl-9 text-sm font-semibold text-terra-deep"
                        >
                          {errorFor("consent")}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <button type="submit" className="btn-primary w-full">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                      Подготовить заявку
                    </button>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      Заявка оформляется письмом в вашей почтовой программе. Данные никуда не отправляются
                      автоматически.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
