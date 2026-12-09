import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3BucketCriteriaForJobSchema, type S3BucketCriteriaForJob } from "./s3-bucket-criteria-for-job.js";
import {
  s3BucketDefinitionForJobSchema,
  type S3BucketDefinitionForJob,
} from "./s3-bucket-definition-for-job.js";
import { scopingSchema, type Scoping } from "./scoping.js";

export type S3JobDefinition = {
  bucketCriteria?: S3BucketCriteriaForJob;
  /**
   * An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to
   * analyze. Each object specifies the account ID for an account and one or more buckets to analyze
   * for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria
   * object, not both.
   */
  bucketDefinitions?: S3BucketDefinitionForJob[];
  scoping?: Scoping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3JobDefinitionSchema: Schema<S3JobDefinition> = s.object<S3JobDefinition>(
  {
    bucketCriteria: s.optional(s.lazy(() => s3BucketCriteriaForJobSchema)),
    bucketDefinitions: s.optional(s.array(s.lazy(() => s3BucketDefinitionForJobSchema))),
    scoping: s.optional(s.lazy(() => scopingSchema)),
  },
  { additionalProperties: s.json() },
);
