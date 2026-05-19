import { useRef, useState, type ChangeEvent } from "react";
import type { Scene } from "../types/scene";
import { parseSceneJson } from "../hooks/useScene";

interface JsonPanelProps {
  exportJson: () => string;
  onLoad: (scene: Scene) => void;
}

export function JsonPanel({ exportJson, onLoad }: JsonPanelProps) {
  const [error, setError] = useState<string | null>(null);
  const [copyMsg, setCopyMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const json = exportJson();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopyMsg("Copiado al portapapeles");
      setTimeout(() => setCopyMsg(null), 2000);
    } catch {
      setError("No se pudo copiar al portapapeles");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "escena.json";
    a.click();
    URL.revokeObjectURL(url);
    setError(null);
  };

  const handleImport = (text: string) => {
    try {
      const loaded = parseSceneJson(text);
      onLoad(loaded);
      setError(null);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Error al importar el JSON",
      );
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        handleImport(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="json-panel">
      <div className="json-header">
        <h3>Modelo de datos (JSON)</h3>
        <div className="json-actions">
          <button type="button" onClick={handleCopy}>
            Copiar
          </button>
          <button type="button" onClick={handleDownload}>
            Descargar
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
          >
            Importar archivo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={handleFileChange}
          />
        </div>
      </div>

      {copyMsg && <p className="success">{copyMsg}</p>}
      {error && <p className="error">{error}</p>}

      <pre className="json-preview">{json}</pre>
    </div>
  );
}
