import { Group, Rect, Circle, RegularPolygon, Text } from "react-konva";
import type { SceneElement } from "../types/scene";
import { getDefaultColor } from "../lib/sceneDefaults";

interface SceneElementShapeProps {
  element: SceneElement;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDragEnd: (id: string, x: number, y: number) => void;
}

function ElementBody({ element }: { element: SceneElement }) {
  const color = element.color ?? getDefaultColor(element.type, element.subtype);
  const { width, height } = element;

  if (element.type === "vehicle") {
    return (
      <Rect
        width={width}
        height={height}
        fill={color}
        cornerRadius={element.subtype === "motorcycle" ? 8 : 4}
        stroke="#1e293b"
        strokeWidth={1}
      />
    );
  }

  if (element.type === "obstacle") {
    if (element.subtype === "pedestrian") {
      return (
        <Circle
          radius={width / 2}
          fill={color}
          stroke="#1e293b"
          strokeWidth={1}
        />
      );
    }
    return (
      <Rect
        width={width}
        height={height}
        fill={color}
        stroke="#1e293b"
        strokeWidth={1}
      />
    );
  }

  if (element.subtype === "sign") {
    return (
      <RegularPolygon
        sides={3}
        radius={width / 2}
        fill={color}
        stroke="#1e293b"
        strokeWidth={1}
      />
    );
  }

  if (element.subtype === "marking") {
    return (
      <Rect
        width={width}
        height={height}
        fill={color}
        stroke="#94a3b8"
        strokeWidth={1}
        dash={[6, 4]}
      />
    );
  }

  return (
    <Rect
      width={width}
      height={height}
      fill={color}
      opacity={0.5}
      stroke="#475569"
      strokeWidth={1}
    />
  );
}

export function SceneElementShape({
  element,
  isSelected,
  onSelect,
  onDragEnd,
}: SceneElementShapeProps) {
  const offsetX = element.width / 2;
  const offsetY = element.height / 2;

  return (
    <Group
      x={element.x + offsetX}
      y={element.y + offsetY}
      offsetX={offsetX}
      offsetY={offsetY}
      rotation={element.rotation}
      draggable
      onClick={() => onSelect(element.id)}
      onTap={() => onSelect(element.id)}
      onDragEnd={(e) => {
        const node = e.target;
        onDragEnd(
          element.id,
          node.x() - offsetX,
          node.y() - offsetY,
        );
      }}
    >
      <ElementBody element={element} />
      {isSelected && (
        <Rect
          width={element.width}
          height={element.height}
          stroke="#f59e0b"
          strokeWidth={2}
          dash={[4, 4]}
          listening={false}
        />
      )}
      {element.label && (
        <Text
          text={element.label}
          width={element.width}
          y={element.height + 4}
          align="center"
          fontSize={11}
          fill="#e2e8f0"
          listening={false}
        />
      )}
    </Group>
  );
}
