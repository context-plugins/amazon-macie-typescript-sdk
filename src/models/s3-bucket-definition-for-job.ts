import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3BucketDefinitionForJob = {
  /** The unique identifier for the Amazon Web Services account that owns the buckets. */
  accountId: string;
  /** An array that lists the names of the buckets. */
  buckets: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketDefinitionForJobSchema: Schema<S3BucketDefinitionForJob> =
  s.object<S3BucketDefinitionForJob>(
    {
      accountId: s.string(),
      buckets: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
