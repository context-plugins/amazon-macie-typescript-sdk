import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criteriaBlockForJobSchema, type CriteriaBlockForJob } from "./criteria-block-for-job.js";

export type S3BucketCriteriaForJob = {
  excludes?: CriteriaBlockForJob;
  includes?: CriteriaBlockForJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketCriteriaForJobSchema: Schema<S3BucketCriteriaForJob> = s.object<S3BucketCriteriaForJob>(
  {
    excludes: s.optional(s.lazy(() => criteriaBlockForJobSchema)),
    includes: s.optional(s.lazy(() => criteriaBlockForJobSchema)),
  },
  { additionalProperties: s.json() },
);
