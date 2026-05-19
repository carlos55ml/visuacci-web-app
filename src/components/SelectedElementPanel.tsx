import type { SceneElement } from "../types/scene";

interface SelectedElementPanelProps {
  element: SceneElement | null;
  onUpdate: (payload: { id: string } & Partial<SceneElement>) => void;
}

export function SelectedElementPanel({
  element,
  onUpdate,
}: SelectedElementPanelProps) {
  if (!element) {
    return (
      <div className="selected-panel">
        <h3>Propiedades</h3>
        <p className="hint">Selecciona un elemento en el lienzo</p>
      </div>
    );
  }

  return (
    <div className="selected-panel">
      <h3>Propiedades</h3>
      <p className="meta">
        {element.type} / {element.subtype}
      </p>

      <label>
        Etiqueta
        <input
          type="text"
          value={element.label ?? ""}
          onChange={(e) =>
            onUpdate({ id: element.id, label: e.target.value })
          }
        />
      </label>

      <label>
        Color
        <input
          type="color"
          value={element.color ?? "#64748b"}
          onChange={(e) =>
            onUpdate({ id: element.id, color: e.target.value })
          }
        />
      </label>

      <label>
        Rotación ({element.rotation}°)
        <input
          type="range"
          min={0}
          max={360}
          value={element.rotation}
          onChange={(e) =>
            onUpdate({
              id: element.id,
              rotation: Number(e.target.value),
            })
          }
        />
      </label>

      <p className="coords">
        Posición: ({Math.round(element.x)}, {Math.round(element.y)})
      </p>
    </div>
  );
}
