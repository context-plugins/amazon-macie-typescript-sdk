import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customDetectionSchema, type CustomDetection } from "./custom-detection.js";

export type CustomDataIdentifiers = {
  /**
   * The custom data identifiers that detected the data, and the number of occurrences of the data
   * that each identifier detected.
   */
  detections?: CustomDetection[];
  /**
   * The total number of occurrences of the data that was detected by the custom data identifiers
   * and produced the finding.
   */
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataIdentifiersSchema: Schema<CustomDataIdentifiers> = s.object<CustomDataIdentifiers>(
  {
    detections: s.optional(s.array(s.lazy(() => customDetectionSchema))),
    totalCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
