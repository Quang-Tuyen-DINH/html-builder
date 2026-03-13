export type View = "gallery" | "editor";

export interface PageSettings {
  backgroundColor: string;
  maxWidth: number;
}

export type FontWeight = "light" | "regular" | "bold";
export type TextAlign = "left" | "center" | "right";

export interface HeadingElement {
  id: string;
  type: "heading";
  content: string;
  color: string;
  fontSize: number;
  fontWeight: FontWeight;
  textAlign: TextAlign;
}

export interface ParagraphElement {
  id: string;
  type: "paragraph";
  content: string;
  color: string;
  fontSize: number;
  textAlign: TextAlign;
}

export interface ImageElement {
  id: string;
  type: "image";
  src: string;
  alt: string;
  borderRadius: number;
}

export interface ButtonElement {
  id: string;
  type: "button";
  content: string;
  href: string;
  color: string;
  backgroundColor: string;
  borderRadius: number;
  fontSize: number;
  textAlign: TextAlign;
}

export interface SpacerElement {
  id: string;
  type: "spacer";
  height: number;
}

export type ElementConfig =
  | HeadingElement
  | ParagraphElement
  | ImageElement
  | ButtonElement
  | SpacerElement;

export interface TemplateDefinition {
  id: string;
  name: string;
  defaultPageSettings: PageSettings;
  defaultElements: ElementConfig[];
}

export interface EditorState {
  templateId: string;
  pageSettings: PageSettings;
  elements: ElementConfig[];
  selectedElementId: string | null;
}
