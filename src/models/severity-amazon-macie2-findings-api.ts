import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { descriptionSchema, type Description } from "./description.js";

export type SeverityAmazonMacie2FindingsApi = {
  /**
   * The qualitative representation of the finding's severity, ranging from Low (least severe) to
   * High (most severe).
   */
  description?: Description;
  /**
   * The numerical representation of the finding's severity, ranging from 1 (least severe) to 3
   * (most severe).
   */
  score?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const severityAmazonMacie2FindingsApiSchema: Schema<SeverityAmazonMacie2FindingsApi> =
  s.object<SeverityAmazonMacie2FindingsApi>(
    {
      description: s.optional(s.lazy(() => descriptionSchema)),
      score: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
