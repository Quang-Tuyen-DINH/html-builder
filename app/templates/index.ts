import { newsletter } from "./newsletter";
import { announcement } from "./announcement";
import { minimal } from "./minimal";
import type { TemplateDefinition } from "../types";

export const TEMPLATES: TemplateDefinition[] = [
  newsletter,
  announcement,
  minimal,
];

export function getTemplateById(id: string): TemplateDefinition | undefined {
  return TEMPLATES.find((t) => t.id === id);
}

export { newsletter, announcement, minimal };
