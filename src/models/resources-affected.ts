import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3BucketSchema, type S3Bucket } from "./s3-bucket.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";

export type ResourcesAffected = {
  s3Bucket?: S3Bucket;
  s3Object?: S3Object;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcesAffectedSchema: Schema<ResourcesAffected> = s.object<ResourcesAffected>(
  {
    s3Bucket: s.optional(s.lazy(() => s3BucketSchema)),
    s3Object: s.optional(s.lazy(() => s3ObjectSchema)),
  },
  { additionalProperties: s.json() },
);
