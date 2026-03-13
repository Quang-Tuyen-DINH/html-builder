import { ElementSidebar } from "./ElementSidebar/ElementSidebar";
import { Canvas } from "./Canvas/Canvas";
import { SettingsPanel } from "./SettingsPanel/SettingsPanel";
import "./Editor.css";

export function Editor() {
  return (
    <div className="editor">
      <ElementSidebar />
      <Canvas />
      <SettingsPanel />
    </div>
  );
}
