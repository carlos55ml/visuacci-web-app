export type ElementType = "vehicle" | "obstacle" | "reference";

export type VehicleSubtype = "car" | "truck" | "motorcycle";
export type ObstacleSubtype = "barrier" | "debris" | "pedestrian";
export type ReferenceSubtype = "road" | "sign" | "marking";

export type ElementSubtype = VehicleSubtype | ObstacleSubtype | ReferenceSubtype;

export interface SceneElement {
  id: string;
  type: ElementType;
  subtype: string;
  x: number;
  y: number;
  rotation: number;
  width: number;
  height: number;
  label?: string;
  color?: string;
}

export interface Scene {
  version: "1.0";
  canvas: { width: number; height: number };
  elements: SceneElement[];
}

export const CANVAS_WIDTH = 900;
export const CANVAS_HEIGHT = 600;

export const EMPTY_SCENE: Scene = {
  version: "1.0",
  canvas: { width: CANVAS_WIDTH, height: CANVAS_HEIGHT },
  elements: [],
};
