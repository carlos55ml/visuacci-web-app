import type {
  ElementSubtype,
  ElementType,
  ObstacleSubtype,
  ReferenceSubtype,
  VehicleSubtype,
} from "../types/scene";

interface ToolbarProps {
  onAdd: (type: ElementType, subtype: ElementSubtype) => void;
  onRemoveSelected: () => void;
  onClear: () => void;
  hasSelection: boolean;
}

function ToolGroup({
  title,
  items,
  onAdd,
}: {
  title: string;
  items: { label: string; type: ElementType; subtype: ElementSubtype }[];
  onAdd: (type: ElementType, subtype: ElementSubtype) => void;
}) {
  return (
    <div className="tool-group">
      <h3>{title}</h3>
      <div className="tool-buttons">
        {items.map((item) => (
          <button
            key={`${item.type}-${item.subtype}`}
            type="button"
            onClick={() => onAdd(item.type, item.subtype)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const VEHICLES: { label: string; subtype: VehicleSubtype }[] = [
  { label: "Coche", subtype: "car" },
  { label: "Camión", subtype: "truck" },
  { label: "Moto", subtype: "motorcycle" },
];

const OBSTACLES: { label: string; subtype: ObstacleSubtype }[] = [
  { label: "Barrera", subtype: "barrier" },
  { label: "Escombro", subtype: "debris" },
  { label: "Peatón", subtype: "pedestrian" },
];

const REFERENCES: { label: string; subtype: ReferenceSubtype }[] = [
  { label: "Vía", subtype: "road" },
  { label: "Señal", subtype: "sign" },
  { label: "Marca", subtype: "marking" },
];

export function Toolbar({
  onAdd,
  onRemoveSelected,
  onClear,
  hasSelection,
}: ToolbarProps) {
  return (
    <aside className="toolbar">
      <h2>Elementos</h2>

      <ToolGroup
        title="Vehículos"
        items={VEHICLES.map((v) => ({
          ...v,
          type: "vehicle" as const,
        }))}
        onAdd={onAdd}
      />

      <ToolGroup
        title="Obstáculos"
        items={OBSTACLES.map((o) => ({
          ...o,
          type: "obstacle" as const,
        }))}
        onAdd={onAdd}
      />

      <ToolGroup
        title="Referencias"
        items={REFERENCES.map((r) => ({
          ...r,
          type: "reference" as const,
        }))}
        onAdd={onAdd}
      />

      <div className="tool-group tool-actions">
        <button
          type="button"
          className="btn-danger"
          onClick={onRemoveSelected}
          disabled={!hasSelection}
        >
          Eliminar seleccionado
        </button>
        <button type="button" className="btn-secondary" onClick={onClear}>
          Limpiar escena
        </button>
      </div>
    </aside>
  );
}
