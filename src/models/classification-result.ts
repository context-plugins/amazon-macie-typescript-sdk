import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  classificationResultStatusSchema,
  type ClassificationResultStatus,
} from "./classification-result-status.js";
import { customDataIdentifiersSchema, type CustomDataIdentifiers } from "./custom-data-identifiers.js";
import { sensitiveDataItemSchema, type SensitiveDataItem } from "./sensitive-data-item.js";

export type ClassificationResult = {
  /**
   * Specifies whether Amazon Macie detected additional occurrences of sensitive data in the S3
   * object. A finding includes location data for a maximum of 15 occurrences of sensitive data.
   * This value can help you determine whether to investigate additional occurrences of sensitive
   * data in an object. You can do this by referring to the corresponding sensitive data discovery
   * result for the finding (classificationDetails.detailedResultsLocation).
   */
  additionalOccurrences?: boolean;
  customDataIdentifiers?: CustomDataIdentifiers;
  /**
   * The type of content, as a MIME type, that the finding applies to. For example,
   * application/gzip, for a GNU Gzip compressed archive file, or application/pdf, for an Adobe
   * Portable Document Format file.
   */
  mimeType?: string;
  /**
   * The category, types, and number of occurrences of the sensitive data that produced the finding.
   */
  sensitiveData?: SensitiveDataItem[];
  /** The total size, in bytes, of the data that the finding applies to. */
  sizeClassified?: number;
  status?: ClassificationResultStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classificationResultSchema: Schema<ClassificationResult> = s.object<ClassificationResult>(
  {
    additionalOccurrences: s.optional(s.boolean()),
    customDataIdentifiers: s.optional(s.lazy(() => customDataIdentifiersSchema)),
    mimeType: s.optional(s.string()),
    sensitiveData: s.optional(s.array(s.lazy(() => sensitiveDataItemSchema))),
    sizeClassified: s.optional(s.int()),
    status: s.optional(s.lazy(() => classificationResultStatusSchema)),
  },
  { additionalProperties: s.json() },
);
