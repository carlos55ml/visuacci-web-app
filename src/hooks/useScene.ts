import { useCallback, useReducer } from "react";
import type { ElementSubtype, ElementType, Scene, SceneElement } from "../types/scene";
import { EMPTY_SCENE } from "../types/scene";
import { createElement } from "../lib/sceneDefaults";

type SceneAction =
  | { type: "ADD_ELEMENT"; payload: SceneElement }
  | { type: "UPDATE_ELEMENT"; payload: { id: string } & Partial<SceneElement> }
  | { type: "REMOVE_ELEMENT"; payload: { id: string } }
  | { type: "LOAD_SCENE"; payload: Scene }
  | { type: "CLEAR_SCENE" };

function sceneReducer(state: Scene, action: SceneAction): Scene {
  switch (action.type) {
    case "ADD_ELEMENT":
      return { ...state, elements: [...state.elements, action.payload] };
    case "UPDATE_ELEMENT": {
      const { id, ...updates } = action.payload;
      return {
        ...state,
        elements: state.elements.map((el) =>
          el.id === id ? { ...el, ...updates } : el,
        ),
      };
    }
    case "REMOVE_ELEMENT":
      return {
        ...state,
        elements: state.elements.filter((el) => el.id !== action.payload.id),
      };
    case "LOAD_SCENE":
      return action.payload;
    case "CLEAR_SCENE":
      return { ...state, elements: [] };
    default:
      return state;
  }
}

function isValidScene(data: unknown): data is Scene {
  if (!data || typeof data !== "object") return false;
  const obj = data as Record<string, unknown>;
  if (obj.version !== "1.0") return false;
  if (!obj.canvas || typeof obj.canvas !== "object") return false;
  const canvas = obj.canvas as Record<string, unknown>;
  if (typeof canvas.width !== "number" || typeof canvas.height !== "number") {
    return false;
  }
  if (!Array.isArray(obj.elements)) return false;
  return obj.elements.every((el) => {
    if (!el || typeof el !== "object") return false;
    const e = el as Record<string, unknown>;
    return (
      typeof e.id === "string" &&
      typeof e.type === "string" &&
      typeof e.subtype === "string" &&
      typeof e.x === "number" &&
      typeof e.y === "number" &&
      typeof e.rotation === "number" &&
      typeof e.width === "number" &&
      typeof e.height === "number"
    );
  });
}

export function parseSceneJson(json: string): Scene {
  const parsed: unknown = JSON.parse(json);
  if (!isValidScene(parsed)) {
    throw new Error(
      "JSON inválido: debe contener version, canvas y elements con la estructura esperada.",
    );
  }
  return parsed;
}

export function useScene(initialScene: Scene = EMPTY_SCENE) {
  const [scene, dispatch] = useReducer(sceneReducer, initialScene);

  const addElement = useCallback((type: ElementType, subtype: ElementSubtype) => {
    dispatch({ type: "ADD_ELEMENT", payload: createElement(type, subtype) });
  }, []);

  const updateElement = useCallback(
    (payload: { id: string } & Partial<SceneElement>) => {
      dispatch({ type: "UPDATE_ELEMENT", payload });
    },
    [],
  );

  const removeElement = useCallback((id: string) => {
    dispatch({ type: "REMOVE_ELEMENT", payload: { id } });
  }, []);

  const loadScene = useCallback((newScene: Scene) => {
    dispatch({ type: "LOAD_SCENE", payload: newScene });
  }, []);

  const clearScene = useCallback(() => {
    dispatch({ type: "CLEAR_SCENE" });
  }, []);

  const exportJson = useCallback(() => JSON.stringify(scene, null, 2), [scene]);

  return {
    scene,
    addElement,
    updateElement,
    removeElement,
    loadScene,
    clearScene,
    exportJson,
  };
}
