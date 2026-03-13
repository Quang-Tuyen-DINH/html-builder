import type { TemplateDefinition } from "../types";

export const newsletter: TemplateDefinition = {
  id: "newsletter",
  name: "Newsletter",
  defaultPageSettings: {
    backgroundColor: "#45435a",
    maxWidth: 680,
  },
  defaultElements: [
    {
      id: "img-hero",
      type: "image",
      src: "https://images.unsplash.com/photo-1631214524115-9942bf927d4a?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Hero image",
      borderRadius: 8,
    },
    {
      id: "spacer-1",
      type: "spacer",
      height: 32,
    },
    {
      id: "heading-1",
      type: "heading",
      content: "Lorem ipsum dolor sit amet",
      color: "#a39ec6",
      fontSize: 28,
      fontWeight: "bold",
      textAlign: "center",
    },
    {
      id: "spacer-2",
      type: "spacer",
      height: 16,
    },
    {
      id: "para-1",
      type: "paragraph",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      color: "#e9e7fe",
      fontSize: 15,
      textAlign: "center",
    },
    {
      id: "spacer-3",
      type: "spacer",
      height: 16,
    },
    {
      id: "para-2",
      type: "paragraph",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      color: "#e9e7fe",
      fontSize: 15,
      textAlign: "center",
    },
  ],
};
