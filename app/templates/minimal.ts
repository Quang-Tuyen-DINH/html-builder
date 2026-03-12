import type { TemplateDefinition } from "../types";

export const minimal: TemplateDefinition = {
  id: "minimal",
  name: "Minimal",
  defaultPageSettings: {
    backgroundColor: "#fdeda9",
    maxWidth: 560,
  },
  defaultElements: [
    {
      id: "spacer-1",
      type: "spacer",
      height: 24,
    },
    {
      id: "heading-1",
      type: "heading",
      content: "Hello there!",
      color: "#33301d",
      fontSize: 72,
      fontWeight: "bold",
      textAlign: "center",
    },
    {
      id: "spacer-2",
      type: "spacer",
      height: 24,
    },
    {
      id: "para-1",
      type: "paragraph",
      content:
        "This is a space for your message. Keep it short, make it count.",
      color: "#33301d",
      fontSize: 18,
      textAlign: "center",
    },
    {
      id: "spacer-3",
      type: "spacer",
      height: 40,
    },
    {
      id: "img-hero",
      type: "image",
      src: "https://plus.unsplash.com/premium_photo-1675279010961-8a6679ff03da?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Featured image",
      borderRadius: 8,
    },
    {
      id: "spacer-4",
      type: "spacer",
      height: 40,
    },
    {
      id: "btn-cta",
      type: "button",
      content: "Get it now",
      href: "#",
      color: "#fdeda9",
      backgroundColor: "#33301d",
      borderRadius: 30,
      fontSize: 20,
      textAlign: "center",
    },
  ],
};
