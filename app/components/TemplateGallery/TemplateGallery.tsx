import { useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { TEMPLATES } from "../../templates";
import { TemplateCard } from "./TemplateCard";
import "./TemplateGallery.css";

export function TemplateGallery() {
  const navigate = useNavigate();

  const handleSelectTemplate = useCallback(
    (id: string) => {
      navigate(`/editor/${id}`);
    },
    [navigate]
  );

  useEffect(() => {
    const prev = document.title;
    document.title = "Template Gallery";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <main className="gallery">
      <h1 className="gallery__title">Choose a template to start</h1>
      <div className="gallery__grid">
        {TEMPLATES.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onSelect={handleSelectTemplate}
          />
        ))}
      </div>
    </main>
  );
}
