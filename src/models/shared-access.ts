import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the bucket is shared with another Amazon Web Services account, an Amazon
 * CloudFront origin access identity (OAI), or a CloudFront origin access control (OAC). Possible
 * values are: EXTERNAL - The bucket is shared with one or more of the following or any combination
 * of the following: a CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that
 * isn't part of your Amazon Macie organization. INTERNAL - The bucket is shared with one or more
 * Amazon Web Services accounts that are part of your Amazon Macie organization. It isn't shared
 * with a CloudFront OAI or OAC. NOT_S
 */
export const SharedAccess = {
  External: "EXTERNAL",
  Internal: "INTERNAL",
  NotShared: "NOT_SHARED",
  Unknown: "UNKNOWN",
} as const;
export type SharedAccess = (typeof SharedAccess)[keyof typeof SharedAccess] | (string & {});

export const sharedAccessSchema: EnumSchema<SharedAccess> = s.enumOf<SharedAccess>(SharedAccess);
