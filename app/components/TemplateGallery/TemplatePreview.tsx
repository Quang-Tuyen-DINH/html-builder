import { useRef, useEffect, useState } from "react";
import type { TemplateDefinition, ElementConfig } from "../../types";
import "./TemplatePreview.css";

interface TemplatePreviewProps {
  template: TemplateDefinition;
}

function PreviewElement({ el }: { el: ElementConfig }) {
  switch (el.type) {
    case "heading":
      return (
        <h1
          style={{
            color: el.color,
            fontSize: el.fontSize,
            fontWeight:
              el.fontWeight === "bold"
                ? 700
                : el.fontWeight === "light"
                  ? 300
                  : 400,
            textAlign: el.textAlign,
            margin: "0 0 8px",
            lineHeight: 1.3,
            wordBreak: "break-word",
          }}
        >
          {el.content}
        </h1>
      );
    case "paragraph":
      return (
        <p
          style={{
            color: el.color,
            fontSize: el.fontSize,
            textAlign: el.textAlign,
            margin: "0 0 8px",
            lineHeight: 1.7,
          }}
        >
          {el.content}
        </p>
      );
    case "image":
      return (
        <div
          style={{
            width: "100%",
            borderRadius: el.borderRadius,
            overflow: "hidden",
            marginBottom: 8,
          }}
        >
          {el.src ? (
            <img
              src={el.src}
              alt={el.alt}
              loading="lazy"
              decoding="async"
              style={{ width: "100%", display: "block" }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                aspectRatio: "16/9",
                background: "#e5e7eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#9ca3af"
                strokeWidth="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
            </div>
          )}
        </div>
      );
    case "button":
      return (
        <div style={{ textAlign: el.textAlign, marginBottom: 8 }}>
          <span
            style={{
              display: "inline-block",
              backgroundColor: el.backgroundColor,
              color: el.color,
              fontSize: el.fontSize,
              fontWeight: 600,
              padding: "14px 32px",
              borderRadius: el.borderRadius,
              lineHeight: 1,
            }}
          >
            {el.content}
          </span>
        </div>
      );
    case "spacer":
      return <div style={{ height: el.height }} />;
    default:
      return null;
  }
}

export function TemplatePreview({ template }: TemplatePreviewProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const templateWidth = template.defaultPageSettings.maxWidth;
  const [scale, setScale] = useState(() => 220 / templateWidth);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const measure = () => {
      if (wrapperRef.current) {
        setScale(wrapperRef.current.offsetWidth / templateWidth);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, [templateWidth]);

  return (
    <div
      ref={wrapperRef}
      className="template-preview"
      style={{ backgroundColor: template.defaultPageSettings.backgroundColor }}
    >
      <div
        className="template-preview__canvas"
        style={{
          width: templateWidth,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          padding: "40px 32px",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {template.defaultElements.map((el) => (
          <PreviewElement key={el.id} el={el} />
        ))}
      </div>
    </div>
  );
}
