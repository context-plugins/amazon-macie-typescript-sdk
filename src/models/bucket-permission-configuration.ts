import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountLevelPermissionsSchema, type AccountLevelPermissions } from "./account-level-permissions.js";
import { bucketLevelPermissionsSchema, type BucketLevelPermissions } from "./bucket-level-permissions.js";

export type BucketPermissionConfiguration = {
  accountLevelPermissions?: AccountLevelPermissions;
  bucketLevelPermissions?: BucketLevelPermissions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketPermissionConfigurationSchema: Schema<BucketPermissionConfiguration> =
  s.object<BucketPermissionConfiguration>(
    {
      accountLevelPermissions: s.optional(s.lazy(() => accountLevelPermissionsSchema)),
      bucketLevelPermissions: s.optional(s.lazy(() => bucketLevelPermissionsSchema)),
    },
    { additionalProperties: s.json() },
  );
