import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rangeSchema, type Range } from "./range.js";

export type Page = {
  lineRange?: Range;
  offsetRange?: Range;
  /** The page number of the page that contains the sensitive data. */
  pageNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pageSchema: Schema<Page> = s.object<Page>(
  {
    lineRange: s.optional(s.lazy(() => rangeSchema)),
    offsetRange: s.optional(s.lazy(() => rangeSchema)),
    pageNumber: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
