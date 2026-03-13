import { useEditorStore } from "../../../store/editorStore";
import { CanvasPage } from "./CanvasPage";
import "./Canvas.css";

export function Canvas() {
  const { selectElement } = useEditorStore();

  return (
    <div className="canvas" onClick={() => selectElement(null)}>
      <CanvasPage />
    </div>
  );
}
