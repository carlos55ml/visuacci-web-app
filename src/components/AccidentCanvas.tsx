import { useRef } from "react";
import { Layer, Rect, Stage, Text } from "react-konva";
import type Konva from "konva";
import type { Scene, SceneElement } from "../types/scene";
import { SceneElementShape } from "./SceneElementShape";

interface AccidentCanvasProps {
  scene: Scene;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onUpdateElement: (payload: { id: string } & Partial<SceneElement>) => void;
}

export function AccidentCanvas({
  scene,
  selectedId,
  onSelect,
  onUpdateElement,
}: AccidentCanvasProps) {
  const stageRef = useRef<Konva.Stage>(null);
  const { width, height } = scene.canvas;

  return (
    <div className="canvas-wrapper">
      <Stage
        ref={stageRef}
        width={width}
        height={height}
        onMouseDown={(e) => {
          if (e.target === e.target.getStage()) {
            onSelect(null);
          }
        }}
        onTouchStart={(e) => {
          if (e.target === e.target.getStage()) {
            onSelect(null);
          }
        }}
      >
        <Layer>
          <Rect width={width} height={height} fill="#334155" />
          <Rect
            x={width * 0.1}
            y={height * 0.2}
            width={width * 0.8}
            height={height * 0.6}
            fill="#475569"
            cornerRadius={4}
          />
          <Rect
            x={width / 2 - 3}
            y={height * 0.2}
            width={6}
            height={height * 0.6}
            fill="#fbbf24"
            dash={[20, 16]}
          />
          <Text
            text="Lienzo de la escena — arrastra los elementos"
            x={16}
            y={12}
            fontSize={13}
            fill="#94a3b8"
          />
          {scene.elements.map((element) => (
            <SceneElementShape
              key={element.id}
              element={element}
              isSelected={selectedId === element.id}
              onSelect={onSelect}
              onDragEnd={(id, x, y) => onUpdateElement({ id, x, y })}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
}
