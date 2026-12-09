import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketCountBySharedAccessType = {
  /**
   * The total number of buckets that are shared with one or more of the following or any
   * combination of the following: an Amazon CloudFront OAI, a CloudFront OAC, or an Amazon Web
   * Services account that isn't in the same Amazon Macie organization.
   */
  external?: number;
  /**
   * The total number of buckets that are shared with one or more Amazon Web Services accounts in
   * the same Amazon Macie organization. These buckets aren't shared with Amazon CloudFront OAIs or
   * OACs.
   */
  internal?: number;
  /**
   * The total number of buckets that aren't shared with other Amazon Web Services accounts, Amazon
   * CloudFront OAIs, or CloudFront OACs.
   */
  notShared?: number;
  /**
   * The total number of buckets that Amazon Macie wasn't able to evaluate shared access settings
   * for. For example, the buckets' permissions settings or a quota prevented Macie from retrieving
   * the requisite data. Macie can't determine whether the buckets are shared with other Amazon Web
   * Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.
   */
  unknown?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketCountBySharedAccessTypeSchema: Schema<BucketCountBySharedAccessType> =
  s.object<BucketCountBySharedAccessType>(
    {
      external: s.optional(s.int()),
      internal: s.optional(s.int()),
      notShared: s.optional(s.int()),
      unknown: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
