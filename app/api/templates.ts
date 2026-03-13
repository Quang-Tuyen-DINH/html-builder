import { getTemplateById } from "../templates";
import type { TemplateDefinition } from "../types";

export type FetchTemplateError =
  | { code: "NOT_FOUND"; message: string }
  | { code: "SERVER_ERROR"; message: string };

const DEFAULT_DELAY_MS = 700;

export function fetchTemplateById(
  id: string,
  options?: {
    delayMs?: number;
    simulateServerError?: boolean;
  }
): Promise<TemplateDefinition> {
  const delayMs = options?.delayMs ?? DEFAULT_DELAY_MS;
  const simulateServerError = options?.simulateServerError ?? id === "error";

  return new Promise((resolve, reject) => {
    const template = getTemplateById(id);

    if (simulateServerError) {
      setTimeout(
        () =>
          reject({
            code: "SERVER_ERROR",
            message: "Something went wrong. Please try again.",
          } as FetchTemplateError),
        Math.min(delayMs, 100)
      );
      return;
    }

    if (!template) {
      setTimeout(
        () =>
          reject({
            code: "NOT_FOUND",
            message: "Template not found.",
          } as FetchTemplateError),
        Math.min(delayMs, 100)
      );
      return;
    }

    setTimeout(() => resolve(template), delayMs);
  });
}
