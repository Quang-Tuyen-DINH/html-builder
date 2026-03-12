import { create } from "zustand";
import type {
  EditorState,
  PageSettings,
  ElementConfig,
  TemplateDefinition,
} from "../types";

interface EditorStore extends EditorState {
  loadTemplate: (template: TemplateDefinition) => void;
  selectElement: (id: string | null) => void;
  updatePageSettings: (patch: Partial<PageSettings>) => void;
  updateElement: (id: string, patch: Partial<ElementConfig>) => void;
  addElement: (el: ElementConfig) => void;
  removeElement: (id: string) => void;
  moveElement: (id: string, direction: "up" | "down") => void;
}

export const useEditorStore = create<EditorStore>((set) => ({
  templateId: "",
  pageSettings: { backgroundColor: "#ffffff", maxWidth: 680 },
  elements: [],
  selectedElementId: null,

  loadTemplate: (template) =>
    set({
      templateId: template.id,
      pageSettings: { ...template.defaultPageSettings },
      elements: template.defaultElements.map((el) => ({ ...el })),
      selectedElementId: null,
    }),

  selectElement: (id) => set({ selectedElementId: id }),

  updatePageSettings: (patch) =>
    set((state) => ({
      pageSettings: { ...state.pageSettings, ...patch },
    })),

  updateElement: (id, patch) =>
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? ({ ...el, ...patch } as ElementConfig) : el
      ),
    })),

  addElement: (el) =>
    set((state) => {
      const els = [...state.elements];
      const idx = state.selectedElementId
        ? els.findIndex((e) => e.id === state.selectedElementId)
        : -1;
      if (idx >= 0) {
        els.splice(idx + 1, 0, el);
      } else {
        els.push(el);
      }
      return { elements: els, selectedElementId: el.id };
    }),

  removeElement: (id) =>
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== id),
      selectedElementId:
        state.selectedElementId === id ? null : state.selectedElementId,
    })),

  moveElement: (id, direction) =>
    set((state) => {
      const els = [...state.elements];
      const idx = els.findIndex((el) => el.id === id);
      if (idx < 0) return {};
      const target = direction === "up" ? idx - 1 : idx + 1;
      if (target < 0 || target >= els.length) return {};
      [els[idx], els[target]] = [els[target], els[idx]];
      return { elements: els };
    }),
}));
