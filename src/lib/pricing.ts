export type TechId = "gazobeton" | "keramika" | "karkas";
export type Floors = 1 | 2 | 3;

export interface CalcInput {
  area: number;
  tech: TechId;
  floors: Floors;
}

export interface TechRate {
  id: TechId;
  label: string;
  /** базовая цена, ₽ за м² (1 этаж, средний размер дома) */
  rate: number;
}

export interface BreakdownItem {
  label: string;
  share: number;
  amount: number;
}

export interface CalcResult {
  total: number;
  min: number;
  max: number;
  perM2: number;
  months: number;
  breakdown: BreakdownItem[];
}

export const TECHS: TechRate[] = [
  { id: "gazobeton", label: "Газобетон", rate: 92000 },
  { id: "keramika", label: "Керамические блоки", rate: 109000 },
  { id: "karkas", label: "Каркасное строительство", rate: 99000 },
];

export const TECH_LABEL: Record<TechId, string> = {
  gazobeton: "Газобетон",
  keramika: "Керамические блоки",
  karkas: "Каркасное строительство",
};

export const FLOOR_OPTIONS: Floors[] = [1, 2, 3];

const FLOOR_FACTOR: Record<Floors, number> = {
  1: 1,
  2: 0.96,
  3: 1.07,
};

export const AREA_MIN = 60;
export const AREA_MAX = 400;

export const DEFAULT_CALC: CalcInput = {
  area: 120,
  tech: "gazobeton",
  floors: 1,
};

const BREAKDOWN_SHARES: { label: string; share: number }[] = [
  { label: "Фундамент", share: 14 },
  { label: "Стены и перекрытия", share: 38 },
  { label: "Кровля", share: 12 },
  { label: "Инженерные системы", share: 22 },
  { label: "Фасад и окна", share: 14 },
];

/** Крупные дома строятся дешевле в пересчёте на м²: чем больше площадь, тем ниже коэффициент. */
function areaFactor(area: number): number {
  if (area < 100) return 1.08;
  if (area < 180) return 1.0;
  if (area < 260) return 0.95;
  return 0.92;
}

const roundTo = (value: number, step: number) => Math.round(value / step) * step;

export function calculate({ area, tech, floors }: CalcInput): CalcResult {
  const safeArea = Math.min(AREA_MAX, Math.max(AREA_MIN, Math.round(area)));
  const rate = TECHS.find((t) => t.id === tech)?.rate ?? TECHS[0].rate;

  const raw = safeArea * rate * FLOOR_FACTOR[floors] * areaFactor(safeArea);
  const total = roundTo(raw, 10000);

  return {
    total,
    min: roundTo(total * 0.96, 10000),
    max: roundTo(total * 1.04, 10000),
    perM2: roundTo(total / safeArea, 100),
    months: Math.round(4 + safeArea / 55 + (floors - 1) * 1.5),
    breakdown: BREAKDOWN_SHARES.map((item) => ({
      ...item,
      amount: roundTo((total * item.share) / 100, 1000),
    })),
  };
}

export function formatRub(value: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}

export function formatMln(value: number): string {
  return `${(value / 1_000_000).toFixed(1).replace(".", ",")} млн ₽`;
}

export function floorsLabel(floors: Floors): string {
  if (floors === 1) return "1 этаж";
  if (floors === 2) return "2 этажа";
  return "3 этажа";
}
