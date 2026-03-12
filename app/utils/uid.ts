import { v4 as uuid } from "uuid";

export function uid(): string {
  return uuid();
}
