import { useEditorStore } from "../../../store/editorStore";
import { HeadingEl } from "../elements/HeadingEl";
import { ParagraphEl } from "../elements/ParagraphEl";
import { ImageEl } from "../elements/ImageEl";
import { ButtonEl } from "../elements/ButtonEl";
import { SpacerEl } from "../elements/SpacerEl";
import type { ElementConfig } from "../../../types";
import "./Canvas.css";

function renderElement(
  el: ElementConfig,
  selectedId: string | null,
  onSelect: (id: string) => void
) {
  switch (el.type) {
    case "heading":
      return (
        <HeadingEl
          key={el.id}
          element={el}
          isSelected={selectedId === el.id}
          onSelect={onSelect}
        />
      );
    case "paragraph":
      return (
        <ParagraphEl
          key={el.id}
          element={el}
          isSelected={selectedId === el.id}
          onSelect={onSelect}
        />
      );
    case "image":
      return (
        <ImageEl
          key={el.id}
          element={el}
          isSelected={selectedId === el.id}
          onSelect={onSelect}
        />
      );
    case "button":
      return (
        <ButtonEl
          key={el.id}
          element={el}
          isSelected={selectedId === el.id}
          onSelect={onSelect}
        />
      );
    case "spacer":
      return (
        <SpacerEl
          key={el.id}
          element={el}
          isSelected={selectedId === el.id}
          onSelect={onSelect}
        />
      );
    default:
      return null;
  }
}

export function CanvasPage() {
  const { pageSettings, elements, selectedElementId, selectElement } =
    useEditorStore();

  return (
    <div
      className="canvas-page"
      style={{
        backgroundColor: pageSettings.backgroundColor,
        maxWidth: pageSettings.maxWidth,
      }}
    >
      {elements.map((el) =>
        renderElement(el, selectedElementId, selectElement)
      )}
    </div>
  );
}
