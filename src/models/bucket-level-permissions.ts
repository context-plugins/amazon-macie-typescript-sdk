import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessControlListSchema, type AccessControlList } from "./access-control-list.js";
import { blockPublicAccessSchema, type BlockPublicAccess } from "./block-public-access.js";
import { bucketPolicySchema, type BucketPolicy } from "./bucket-policy.js";

export type BucketLevelPermissions = {
  accessControlList?: AccessControlList;
  blockPublicAccess?: BlockPublicAccess;
  bucketPolicy?: BucketPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketLevelPermissionsSchema: Schema<BucketLevelPermissions> = s.object<BucketLevelPermissions>(
  {
    accessControlList: s.optional(s.lazy(() => accessControlListSchema)),
    blockPublicAccess: s.optional(s.lazy(() => blockPublicAccessSchema)),
    bucketPolicy: s.optional(s.lazy(() => bucketPolicySchema)),
  },
  { additionalProperties: s.json() },
);
