import type { ParagraphElement } from "../../../types";
import "./elements.css";

interface ParagraphElProps {
  element: ParagraphElement;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function ParagraphEl({
  element,
  isSelected,
  onSelect,
}: ParagraphElProps) {
  return (
    <p
      className={`canvas-element paragraph-el${isSelected ? " canvas-element--selected" : ""}`}
      style={{
        color: element.color,
        fontSize: element.fontSize,
        textAlign: element.textAlign,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
    >
      {element.content}
    </p>
  );
}
