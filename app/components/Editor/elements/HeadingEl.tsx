import type { HeadingElement } from "../../../types";
import "./elements.css";

interface HeadingElProps {
  element: HeadingElement;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function HeadingEl({ element, isSelected, onSelect }: HeadingElProps) {
  const fontWeight =
    element.fontWeight === "bold"
      ? 700
      : element.fontWeight === "light"
        ? 300
        : 400;

  return (
    <h1
      className={`canvas-element heading-el${isSelected ? " canvas-element--selected" : ""}`}
      style={{
        color: element.color,
        fontSize: element.fontSize,
        fontWeight,
        textAlign: element.textAlign,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
    >
      {element.content}
    </h1>
  );
}
