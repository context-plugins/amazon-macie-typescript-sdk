import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3BucketOwner = {
  /** The display name of the account that owns the bucket. */
  displayName?: string;
  /** The canonical user ID for the account that owns the bucket. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketOwnerSchema: Schema<S3BucketOwner> = s.object<S3BucketOwner>(
  {
    displayName: s.optional(s.string()),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
