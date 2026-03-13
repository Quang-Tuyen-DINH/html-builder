import { useEditorStore } from "../../../store/editorStore";
import { PageSettings } from "./PageSettings";
import { HeadingSettings } from "./HeadingSettings";
import { ParagraphSettings } from "./ParagraphSettings";
import { ImageSettings } from "./ImageSettings";
import { ButtonSettings } from "./ButtonSettings";
import { SpacerSettings } from "./SpacerSettings";
import "./SettingsPanel.css";

const ELEMENT_TYPE_LABELS: Record<string, string> = {
  heading: "Heading settings",
  paragraph: "Text settings",
  image: "Image settings",
  button: "Button settings",
  spacer: "Spacer settings",
};

export function SettingsPanel() {
  const { elements, selectedElementId, removeElement, moveElement } =
    useEditorStore();

  const selectedElement = selectedElementId
    ? elements.find((el) => el.id === selectedElementId)
    : null;

  const selectedIndex = selectedElementId
    ? elements.findIndex((el) => el.id === selectedElementId)
    : -1;

  const panelTitle = selectedElement
    ? (ELEMENT_TYPE_LABELS[selectedElement.type] ?? "Element settings")
    : "Page settings";

  return (
    <aside className="settings-panel">
      <div className="settings-panel__header">
        <h2 className="settings-panel__title">{panelTitle}</h2>
        {selectedElement && (
          <div className="settings-panel__actions">
            <button
              className="settings-panel__action-btn"
              title="Move up"
              disabled={selectedIndex === 0}
              onClick={() => moveElement(selectedElement.id, "up")}
            >
              ↑
            </button>
            <button
              className="settings-panel__action-btn"
              title="Move down"
              disabled={selectedIndex === elements.length - 1}
              onClick={() => moveElement(selectedElement.id, "down")}
            >
              ↓
            </button>
            <button
              className="settings-panel__action-btn settings-panel__action-btn--danger"
              title="Remove element"
              onClick={() => removeElement(selectedElement.id)}
            >
              ✕
            </button>
          </div>
        )}
      </div>
      <div className="settings-panel__body">
        {!selectedElement && <PageSettings />}
        {selectedElement?.type === "heading" && (
          <HeadingSettings element={selectedElement} />
        )}
        {selectedElement?.type === "paragraph" && (
          <ParagraphSettings element={selectedElement} />
        )}
        {selectedElement?.type === "image" && (
          <ImageSettings element={selectedElement} />
        )}
        {selectedElement?.type === "button" && (
          <ButtonSettings element={selectedElement} />
        )}
        {selectedElement?.type === "spacer" && (
          <SpacerSettings element={selectedElement} />
        )}
      </div>
    </aside>
  );
}
