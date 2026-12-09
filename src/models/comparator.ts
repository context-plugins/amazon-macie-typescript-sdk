import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator to use in the condition. Valid values are EQ (equals) and NE (not equals). */
export const Comparator = {
  Eq: "EQ",
  Ne: "NE",
} as const;
export type Comparator = (typeof Comparator)[keyof typeof Comparator] | (string & {});

export const comparatorSchema: EnumSchema<Comparator> = s.enumOf<Comparator>(Comparator);
