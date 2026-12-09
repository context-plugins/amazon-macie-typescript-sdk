import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The qualitative representation of the finding's severity, ranging from Low (least severe) to High
 * (most severe).
 */
export const Description = {
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type Description = (typeof Description)[keyof typeof Description] | (string & {});

export const descriptionSchema: EnumSchema<Description> = s.enumOf<Description>(Description);
