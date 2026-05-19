import { useMemo, useState } from "react";
import { AccidentCanvas } from "./components/AccidentCanvas";
import { JsonPanel } from "./components/JsonPanel";
import { SelectedElementPanel } from "./components/SelectedElementPanel";
import { Toolbar } from "./components/Toolbar";
import { useScene } from "./hooks/useScene";
import "./App.css";
import { Footer } from "./components/Footer";

function App() {
  const {
    scene,
    addElement,
    updateElement,
    removeElement,
    loadScene,
    clearScene,
    exportJson,
  } = useScene();

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedElement = useMemo(
    () => scene.elements.find((el) => el.id === selectedId) ?? null,
    [scene.elements, selectedId],
  );

  const handleRemoveSelected = () => {
    if (selectedId) {
      removeElement(selectedId);
      setSelectedId(null);
    }
  };

  const handleLoad = (loaded: typeof scene) => {
    loadScene(loaded);
    setSelectedId(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Visuacci</h1>
        <p>Representación visual interactiva de accidentes</p>
      </header>

      <main className="app-main">
        <Toolbar
          onAdd={addElement}
          onRemoveSelected={handleRemoveSelected}
          onClear={() => {
            clearScene();
            setSelectedId(null);
          }}
          hasSelection={selectedId !== null}
        />

        <section className="workspace">
          <AccidentCanvas
            scene={scene}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onUpdateElement={updateElement}
          />

          <SelectedElementPanel
            element={selectedElement}
            onUpdate={updateElement}
          />

          <JsonPanel exportJson={exportJson} onLoad={handleLoad} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
