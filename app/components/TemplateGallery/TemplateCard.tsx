import { memo } from "react";
import type { TemplateDefinition } from "../../types";
import { TemplatePreview } from "./TemplatePreview";
import "./TemplateCard.css";

interface TemplateCardProps {
  template: TemplateDefinition;
  onSelect: (id: string) => void;
}

export const TemplateCard = memo(function TemplateCard({
  template,
  onSelect,
}: TemplateCardProps) {
  return (
    <button className="template-card" onClick={() => onSelect(template.id)}>
      <div className="template-card__preview">
        <TemplatePreview template={template} />
      </div>
      <span className="template-card__name">{template.name}</span>
    </button>
  );
});
