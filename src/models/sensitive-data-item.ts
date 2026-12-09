import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { defaultDetectionSchema, type DefaultDetection } from "./default-detection.js";

export type SensitiveDataItem = {
  /**
   * The category of sensitive data that was detected. For example: CREDENTIALS, for credentials
   * data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for
   * financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health
   * information, such as health insurance identification numbers, or personally identifiable
   * information, such as passport numbers.
   */
  category?: Category;
  /**
   * An array of objects, one for each type of sensitive data that was detected. Each object reports
   * the number of occurrences of a specific type of sensitive data that was detected, and the
   * location of up to 15 of those occurrences.
   */
  detections?: DefaultDetection[];
  /** The total number of occurrences of the sensitive data that was detected. */
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sensitiveDataItemSchema: Schema<SensitiveDataItem> = s.object<SensitiveDataItem>(
  {
    category: s.optional(s.lazy(() => categorySchema)),
    detections: s.optional(s.array(s.lazy(() => defaultDetectionSchema))),
    totalCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
