import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property to use in the condition. */
export const KeyAmazonMacie2JobsApi = {
  AccountId: "ACCOUNT_ID",
  S3BucketName: "S3_BUCKET_NAME",
  S3BucketEffectivePermission: "S3_BUCKET_EFFECTIVE_PERMISSION",
  S3BucketSharedAccess: "S3_BUCKET_SHARED_ACCESS",
} as const;
export type KeyAmazonMacie2JobsApi =
  | (typeof KeyAmazonMacie2JobsApi)[keyof typeof KeyAmazonMacie2JobsApi]
  | (string & {});

export const keyAmazonMacie2JobsApiSchema: EnumSchema<KeyAmazonMacie2JobsApi> =
  s.enumOf<KeyAmazonMacie2JobsApi>(KeyAmazonMacie2JobsApi);
