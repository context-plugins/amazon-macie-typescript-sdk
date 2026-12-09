import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bucketPermissionConfigurationSchema,
  type BucketPermissionConfiguration,
} from "./bucket-permission-configuration.js";
import { effectivePermissionSchema, type EffectivePermission } from "./effective-permission.js";

export type BucketPublicAccess = {
  /**
   * Specifies whether the bucket is publicly accessible due to the combination of permissions
   * settings that apply to the bucket. Possible values are: NOT_PUBLIC - The bucket isn't publicly
   * accessible. PUBLIC - The bucket is publicly accessible. UNKNOWN - Amazon Macie can't determine
   * whether the bucket is publicly accessible.
   */
  effectivePermission?: EffectivePermission;
  permissionConfiguration?: BucketPermissionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketPublicAccessSchema: Schema<BucketPublicAccess> = s.object<BucketPublicAccess>(
  {
    effectivePermission: s.optional(s.lazy(() => effectivePermissionSchema)),
    permissionConfiguration: s.optional(s.lazy(() => bucketPermissionConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
