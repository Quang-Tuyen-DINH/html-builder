import type { ImageElement } from "../../../types";
import "./elements.css";

interface ImageElProps {
  element: ImageElement;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function ImageEl({ element, isSelected, onSelect }: ImageElProps) {
  return (
    <div
      className={`canvas-element image-el${isSelected ? " canvas-element--selected" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
      style={{ borderRadius: element.borderRadius }}
    >
      {element.src ? (
        <img className="image-el__img" src={element.src} alt={element.alt} />
      ) : (
        <div className="image-el__placeholder">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9ca3af"
            strokeWidth="1.5"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
          <span>Add image URL in settings</span>
        </div>
      )}
    </div>
  );
}
