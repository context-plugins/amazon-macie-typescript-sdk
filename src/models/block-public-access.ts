import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BlockPublicAccess = {
  /**
   * Specifies whether Amazon S3 blocks public access control lists (ACLs) for the bucket and
   * objects in the bucket.
   */
  blockPublicAcls?: boolean;
  /** Specifies whether Amazon S3 blocks public bucket policies for the bucket. */
  blockPublicPolicy?: boolean;
  /** Specifies whether Amazon S3 ignores public ACLs for the bucket and objects in the bucket. */
  ignorePublicAcls?: boolean;
  /** Specifies whether Amazon S3 restricts public bucket policies for the bucket. */
  restrictPublicBuckets?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockPublicAccessSchema: Schema<BlockPublicAccess> = s.object<BlockPublicAccess>(
  {
    blockPublicAcls: s.optional(s.boolean()),
    blockPublicPolicy: s.optional(s.boolean()),
    ignorePublicAcls: s.optional(s.boolean()),
    restrictPublicBuckets: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
