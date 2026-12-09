import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { classificationResultSchema, type ClassificationResult } from "./classification-result.js";
import { originTypeSchema, type OriginType } from "./origin-type.js";

export type ClassificationDetails = {
  /**
   * The path to the folder or file in Amazon S3 that contains the corresponding sensitive data
   * discovery result for the finding. If a finding applies to a large archive or compressed file,
   * this value is the path to a folder. Otherwise, this value is the path to a file.
   */
  detailedResultsLocation?: string;
  /**
   * The Amazon Resource Name (ARN) of the classification job that produced the finding. This value
   * is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.
   */
  jobArn?: string;
  /**
   * The unique identifier for the classification job that produced the finding. This value is null
   * if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.
   */
  jobId?: string;
  /**
   * Specifies how Amazon Macie found the sensitive data that produced the finding. Possible values
   * are: SENSITIVE_DATA_DISCOVERY_JOB, for a classification job; and,
   * AUTOMATED_SENSITIVE_DATA_DISCOVERY, for automated sensitive data discovery.
   */
  originType?: OriginType;
  result?: ClassificationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classificationDetailsSchema: Schema<ClassificationDetails> = s.object<ClassificationDetails>(
  {
    detailedResultsLocation: s.optional(s.string()),
    jobArn: s.optional(s.string()),
    jobId: s.optional(s.string()),
    originType: s.optional(s.lazy(() => originTypeSchema)),
    result: s.optional(s.lazy(() => classificationResultSchema)),
  },
  { additionalProperties: s.json() },
);
