import { useEditorStore } from "../../../store/editorStore";
import type { ElementConfig } from "../../../types";
import { uid } from "../../../utils/uid";
import "./ElementSidebar.css";

interface ElementType {
  label: string;
  create: () => ElementConfig;
}

const ELEMENT_TYPES: ElementType[] = [
  {
    label: "Heading",
    create: () => ({
      id: uid(),
      type: "heading",
      content: "New heading",
      color: "#111827",
      fontSize: 28,
      fontWeight: "bold",
      textAlign: "left",
    }),
  },
  {
    label: "Text",
    create: () => ({
      id: uid(),
      type: "paragraph",
      content: "New paragraph text.",
      color: "#374151",
      fontSize: 15,
      textAlign: "left",
    }),
  },
  {
    label: "Image",
    create: () => ({
      id: uid(),
      type: "image",
      src: "",
      alt: "",
      borderRadius: 8,
    }),
  },
  {
    label: "Button",
    create: () => ({
      id: uid(),
      type: "button",
      content: "Click me",
      href: "#",
      color: "#ffffff",
      backgroundColor: "#6366f1",
      borderRadius: 8,
      fontSize: 15,
      textAlign: "center",
    }),
  },
  {
    label: "Spacer",
    create: () => ({
      id: uid(),
      type: "spacer",
      height: 32,
    }),
  },
];

export function ElementSidebar() {
  const { addElement } = useEditorStore();

  return (
    <aside className="element-sidebar">
      <div className="element-sidebar__header">Add element</div>
      <div className="element-sidebar__list">
        {ELEMENT_TYPES.map((et) => (
          <button
            key={et.label}
            className="element-sidebar__btn"
            onClick={() => addElement(et.create())}
          >
            <span className="element-sidebar__btn-label">{et.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
