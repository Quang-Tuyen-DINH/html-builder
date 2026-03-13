import type { EditorState, ElementConfig } from "../types";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function elementToHtml(el: ElementConfig): string {
  switch (el.type) {
    case "heading": {
      const fw =
        el.fontWeight === "bold" ? 700 : el.fontWeight === "light" ? 300 : 400;
      return `<h1 style="color:${el.color};font-size:${el.fontSize}px;font-weight:${fw};text-align:${el.textAlign};margin:0;line-height:1.3;">${escapeHtml(el.content)}</h1>`;
    }
    case "paragraph":
      return `<p style="color:${el.color};font-size:${el.fontSize}px;text-align:${el.textAlign};margin:0;line-height:1.7;">${escapeHtml(el.content)}</p>`;
    case "image":
      if (!el.src) {
        return `<div style="width:100%;aspect-ratio:16/9;background:#e5e7eb;display:flex;align-items:center;justify-content:center;border-radius:${el.borderRadius}px;">
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
  </svg>
</div>`;
      }
      return `<img src="${escapeHtml(el.src)}" alt="${escapeHtml(el.alt)}" loading="lazy" style="width:100%;display:block;border-radius:${el.borderRadius}px;" />`;
    case "button":
      return `<div style="text-align:${el.textAlign};">
  <a href="${escapeHtml(el.href || "#")}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:${el.backgroundColor};color:${el.color};font-size:${el.fontSize}px;font-weight:600;padding:14px 32px;border-radius:${el.borderRadius}px;text-decoration:none;font-family:inherit;">${escapeHtml(el.content)}</a>
</div>`;
    case "spacer":
      return `<div style="height:${el.height}px;"></div>`;
    default:
      return "";
  }
}

export function exportToHtml(state: EditorState): string {
  const { pageSettings, elements } = state;
  const body = elements.map(elementToHtml).join("\n      ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Page</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
  </style>
</head>
<body>
  <div style="max-width:${pageSettings.maxWidth}px;background-color:${pageSettings.backgroundColor};margin:0 auto;padding:40px 24px;">
    ${body}
  </div>
</body>
</html>`;
}
