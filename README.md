# HTML Builder

A browser-based builder that lets users pick a template, customize it (page and element settings), and export a static HTML page. Built with React and CSS only.

---

## Description

- **Template gallery:** Browse and choose pre-defined templates.
- **Editor:** Page-level settings (background, width) and per-element settings (text, colors, spacing, etc.) update the preview immediately.
- **Add / remove / reorder:** Add new elements (heading, text, image, button, spacer), remove or move them.
- **Export:** Download the current page as a static HTML file that can be opened in any browser.

---

## Tech Stack & Decisions

| Choice | Reason |
|--------|--------|
| **React** | Required. |
| **TypeScript** | Typed element and template models reduce bugs and document the data shape. |
| **Vite** | Fast dev and build. |
| **React Router** | Two main screens (gallery vs editor). |
| **Zustand** | Single store for template id, page settings, and elements. Avoids prop drilling; canvas and settings panel read/update the same state so the preview stays in sync. |
| **Plain CSS** | Required. |
| **Prettier + ESLint** | Consistent formatting and basic lint (quotes, max line length); Prettier handles indentation and style. |

**Architecture in short:** The app is over one source of truth (Zustand store). Templates are loaded via a small API layer (`app/api/templates.ts`) that can be swapped for a real backend later (scalable). The editor route is lazy-loaded to split the bundle.

---

## Repo Structure

```
app/
├── api/                   # API layer
├── components/            # React components
│   ├── AppHeader/
│   ├── TemplateGallery/   # Gallery + TemplateCard, TemplatePreview
│   ├── EditorRoute/       # Loads template, handles loading/error/success
│   ├── Editor/            # Canvas, SettingsPanel, ElementSidebar, elements, controls
│   ├── ErrorBoundary/
│   └── Toast/
├── store/                 # Zustand store (editor state)
├── styles/                # global.css, tokens.css
├── templates/             # Template definitions (mock data)
├── types/                 # TypeScript types
├── utils/                 # htmlExporter, downloadFile, uid
├── App.tsx
└── main.tsx
```

---

## How to Run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (e.g. `http://localhost:5173`).

**Build for production:**

```bash
npm run build
npm run preview
```

**Lint & format:**

```bash
npm run lint      # ESLint
npm run format    # Prettier
```

---

## How to Use

1. **Choose a template** on the home screen, then click a card to open the editor.
2. **Edit the page:** Click the canvas background to edit page settings (background color, width). Click a block (heading, text, image, button, spacer) to edit it in the right panel.
3. **Add blocks:** Use the left sidebar “Add element” to insert heading, text, image, button, or spacer.
4. **Reorder / remove:** With a block selected, use the ↑ / ↓ and delete buttons in the right panel.
5. **Export:** Click **Export** in the header to export template. Open it in a browser to view the static result.

---

## Architecture (Component & Data Flow)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  App (Router, ErrorBoundary, Suspense)                                  │
│  ├── AppHeader                                                          │
│  └── Routes                                                             │
│       ├── /           -> TemplateGallery                                │
│       └── /editor/:id -> EditorRoute (fetch template -> load into store │
│                         -> render Editor or loading/error UI)           │
└─────────────────────────────────────────────────────────────────────────┘
                                        │
                    ┌───────────────────┴───────────────────┐
                    ▼                                       ▼
┌───────────────────────────────┐     ┌───────────────────────────────────┐
│  EditorRoute                  │     │  Zustand store                    │
│  (loading / error / success)  │────>│  templateId, pageSettings,        │
│  fetchTemplateById(id)        │     │  elements[], selectedElementId    │
└───────────────────────────────┘     └───────────────────────────────────┘
                    │                                       │
                    │                         ┌─────────────┼─────────────┐
                    ▼                         ▼             ▼             ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  Editor                                                                 │
│  ├── ElementSidebar  (Add elements in canvas)                           │
│  ├── Canvas  (Preview)                                                  │
│  └── SettingsPanel  (updatePageSettings, updateElement, remove, move)   │
└─────────────────────────────────────────────────────────────────────────┘
```

**Flow in words:**

- **Gallery -> Editor:** User clicks a template -> navigate to `/editor/:id` -> `EditorRoute` calls `fetchTemplateById(id)` -> on success, `loadTemplate(template)` writes to the store -> `Editor` renders; Canvas and SettingsPanel read from the store.
- **Editing:** User selects an element -> `selectElement(id)`; SettingsPanel shows that element’s settings; changes call `updateElement` / `updatePageSettings` -> store updates -> Canvas re-renders (immediate preview).
- **Export:** User clicks Export -> `exportToHtml(store)` builds HTML from current `pageSettings` and `elements` -> `downloadFile` triggers download; Toast confirms.