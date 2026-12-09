import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of object to apply the condition to. */
export const Target = {
  S3Object: "S3_OBJECT",
} as const;
export type Target = (typeof Target)[keyof typeof Target] | (string & {});

export const targetSchema: EnumSchema<Target> = s.enumOf<Target>(Target);
