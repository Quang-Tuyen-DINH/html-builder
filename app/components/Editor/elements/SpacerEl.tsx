import type { SpacerElement } from "../../../types";
import "./elements.css";

interface SpacerElProps {
  element: SpacerElement;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function SpacerEl({ element, isSelected, onSelect }: SpacerElProps) {
  return (
    <div
      className={`canvas-element spacer-el${isSelected ? " canvas-element--selected" : ""}`}
      style={{ height: element.height }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
    >
      {isSelected && <div className="spacer-el__label">{element.height}px</div>}
    </div>
  );
}
