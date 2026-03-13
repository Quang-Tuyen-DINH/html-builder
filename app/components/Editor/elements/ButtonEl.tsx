import type { ButtonElement } from "../../../types";
import "./elements.css";

interface ButtonElProps {
  element: ButtonElement;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function ButtonEl({ element, isSelected, onSelect }: ButtonElProps) {
  const justifyContent =
    element.textAlign === "left"
      ? "flex-start"
      : element.textAlign === "right"
        ? "flex-end"
        : "center";

  return (
    <div
      className={`canvas-element button-el${isSelected ? " canvas-element--selected" : ""}`}
      style={{ justifyContent }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
    >
      <span
        className="button-el__inner"
        style={{
          backgroundColor: element.backgroundColor,
          color: element.color,
          fontSize: element.fontSize,
          borderRadius: element.borderRadius,
        }}
      >
        {element.content}
      </span>
    </div>
  );
}
