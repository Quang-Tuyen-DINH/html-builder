import type { TemplateDefinition } from "../types";

export const announcement: TemplateDefinition = {
  id: "announcement",
  name: "Announcement",
  defaultPageSettings: {
    backgroundColor: "#fbf9e8",
    maxWidth: 600,
  },
  defaultElements: [
    {
      id: "spacer-1",
      type: "spacer",
      height: 48,
    },
    {
      id: "heading-1",
      type: "heading",
      content: "Something big is coming",
      color: "#e56341",
      fontSize: 40,
      fontWeight: "bold",
      textAlign: "left",
    },
    {
      id: "spacer-2",
      type: "spacer",
      height: 24,
    },
    {
      id: "img-hero",
      type: "image",
      src: "https://images.unsplash.com/photo-1612731486606-2614b4d74921?q=80&w=1120&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Product preview",
      borderRadius: 8,
    },
    {
      id: "spacer-3",
      type: "spacer",
      height: 40,
    },
    {
      id: "para-1",
      type: "paragraph",
      content:
        "We've been working on something that will completely change the way you create. Stay tuned for the big reveal — you won't want to miss it.",
      color: "#e56341",
      fontSize: 16,
      textAlign: "left",
    },
    {
      id: "spacer-4",
      type: "spacer",
      height: 40,
    },
    {
      id: "btn-cta",
      type: "button",
      content: "Get early access",
      href: "#",
      color: "#fbf9e8",
      backgroundColor: "#5c180a",
      borderRadius: 8,
      fontSize: 16,
      textAlign: "left",
    },
    {
      id: "spacer-5",
      type: "spacer",
      height: 48,
    },
  ],
};
