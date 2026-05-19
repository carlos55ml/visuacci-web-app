# Visuacci

Representación visual interactiva de accidentes. Permite recrear una escena básica añadiendo y moviendo vehículos, obstáculos y referencias del entorno sobre un lienzo, manteniendo un modelo de datos exportable en JSON.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

Para compilar la versión de producción:

```bash
npm run build
npm run preview
```

## Uso

1. En la barra lateral izquierda, pulsa un botón para **añadir** un elemento (vehículo, obstáculo o referencia).
2. **Arrastra** los elementos en el lienzo para posicionarlos.
3. **Haz clic** en un elemento para seleccionarlo y editar etiqueta, color o rotación en el panel de propiedades.
4. El panel inferior muestra el **JSON en tiempo real** de la escena.
5. Usa **Copiar**, **Descargar** o **Importar archivo** para exportar o recuperar una escena.

## Modelo de datos

La escena se representa como un objeto JSON con dos niveles: la escena (`Scene`) y sus elementos (`SceneElement`).

### `Scene`

| Campo      | Tipo     | Descripción                          |
|------------|----------|--------------------------------------|
| `version`  | `"1.0"`  | Versión del formato                  |
| `canvas`   | objeto   | `{ width, height }` del lienzo       |
| `elements` | array    | Lista de elementos de la escena      |

### `SceneElement`

| Campo      | Tipo     | Descripción                                      |
|------------|----------|--------------------------------------------------|
| `id`       | string   | Identificador único (UUID)                       |
| `type`     | string   | `"vehicle"` \| `"obstacle"` \| `"reference"`     |
| `subtype`  | string   | Variante visual (p. ej. `"car"`, `"barrier"`)    |
| `x`, `y`   | number   | Posición en píxeles (esquina superior izquierda) |
| `rotation` | number   | Rotación en grados                               |
| `width`    | number   | Ancho en píxeles                                 |
| `height`   | number   | Alto en píxeles                                  |
| `label`    | string?  | Texto mostrado bajo el elemento                  |
| `color`    | string?  | Color principal (hex)                            |

### Ejemplo de escena

```json
{
  "version": "1.0",
  "canvas": { "width": 900, "height": 600 },
  "elements": [
    {
      "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "type": "vehicle",
      "subtype": "car",
      "x": 320,
      "y": 280,
      "rotation": 15,
      "width": 80,
      "height": 40,
      "label": "Coche",
      "color": "#2563eb"
    },
    {
      "id": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
      "type": "obstacle",
      "subtype": "barrier",
      "x": 450,
      "y": 260,
      "rotation": 0,
      "width": 60,
      "height": 20,
      "label": "Barrera",
      "color": "#dc2626"
    },
    {
      "id": "c3d4e5f6-a7b8-9012-cdef-123456789012",
      "type": "reference",
      "subtype": "sign",
      "x": 180,
      "y": 200,
      "rotation": 0,
      "width": 36,
      "height": 36,
      "label": "Señal",
      "color": "#ca8a04"
    }
  ]
}
```

## Decisiones técnicas

- **React + Konva (`react-konva`)**: el lienzo usa `Stage` y `Layer`; cada elemento es un `Group` arrastrable que actualiza `x` e `y` en el modelo al soltar (`onDragEnd`).
- **Estado con `useReducer`**: todas las mutaciones de la escena pasan por acciones tipadas (`ADD_ELEMENT`, `UPDATE_ELEMENT`, etc.), lo que mantiene el JSON como reflejo fiel del estado.
- **Separación modelo / vista**: los tipos viven en `src/types/scene.ts`; la fábrica de elementos en `src/lib/sceneDefaults.ts`; los componentes Konva solo renderizan y emiten eventos.

## Estructura del proyecto

```
src/
├── types/scene.ts          # Tipos del modelo
├── hooks/useScene.ts       # Estado y acciones de la escena
├── lib/sceneDefaults.ts    # Creación de elementos por defecto
├── components/
│   ├── AccidentCanvas.tsx  # Lienzo Konva
│   ├── SceneElementShape.tsx
│   ├── Toolbar.tsx
│   ├── SelectedElementPanel.tsx
│   └── JsonPanel.tsx
└── App.tsx
```

## Stack

- React 19 + TypeScript
- Vite
- Konva + react-konva
