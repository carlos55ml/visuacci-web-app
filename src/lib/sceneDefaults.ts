import type {
  ElementSubtype,
  ElementType,
  SceneElement,
} from "../types/scene";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "../types/scene";

const DEFAULT_COLORS: Record<ElementType, Record<string, string>> = {
  vehicle: {
    car: "#2563eb",
    truck: "#1d4ed8",
    motorcycle: "#3b82f6",
  },
  obstacle: {
    barrier: "#dc2626",
    debris: "#b45309",
    pedestrian: "#7c3aed",
  },
  reference: {
    road: "#6b7280",
    sign: "#ca8a04",
    marking: "#ffffff",
  },
};

const DEFAULT_SIZES: Record<ElementType, Record<string, { width: number; height: number }>> = {
  vehicle: {
    car: { width: 80, height: 40 },
    truck: { width: 100, height: 45 },
    motorcycle: { width: 50, height: 30 },
  },
  obstacle: {
    barrier: { width: 60, height: 20 },
    debris: { width: 40, height: 40 },
    pedestrian: { width: 24, height: 24 },
  },
  reference: {
    road: { width: 200, height: 120 },
    sign: { width: 36, height: 36 },
    marking: { width: 80, height: 12 },
  },
};

const DEFAULT_LABELS: Record<ElementType, Record<string, string>> = {
  vehicle: { car: "Coche", truck: "Camión", motorcycle: "Moto" },
  obstacle: { barrier: "Barrera", debris: "Escombro", pedestrian: "Peatón" },
  reference: { road: "Vía", sign: "Señal", marking: "Marca" },
};

let spawnOffset = 0;

export function createElement(
  type: ElementType,
  subtype: ElementSubtype,
): SceneElement {
  const size = DEFAULT_SIZES[type][subtype] ?? { width: 60, height: 40 };
  const color = DEFAULT_COLORS[type][subtype] ?? "#64748b";
  const label = DEFAULT_LABELS[type][subtype] ?? subtype;

  spawnOffset = (spawnOffset + 30) % 150;
  const x = CANVAS_WIDTH / 2 - size.width / 2 + spawnOffset;
  const y = CANVAS_HEIGHT / 2 - size.height / 2 + spawnOffset;

  return {
    id: crypto.randomUUID(),
    type,
    subtype,
    x,
    y,
    rotation: 0,
    width: size.width,
    height: size.height,
    label,
    color,
  };
}

export function getDefaultColor(type: ElementType, subtype: string): string {
  return DEFAULT_COLORS[type][subtype] ?? "#64748b";
}
