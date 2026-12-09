import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the bucket is publicly accessible due to the combination of permissions
 * settings that apply to the bucket. Possible values are: NOT_PUBLIC - The bucket isn't publicly
 * accessible. PUBLIC - The bucket is publicly accessible. UNKNOWN - Amazon Macie can't determine
 * whether the bucket is publicly accessible.
 */
export const EffectivePermission = {
  Public: "PUBLIC",
  NotPublic: "NOT_PUBLIC",
  Unknown: "UNKNOWN",
} as const;
export type EffectivePermission =
  | (typeof EffectivePermission)[keyof typeof EffectivePermission]
  | (string & {});

export const effectivePermissionSchema: EnumSchema<EffectivePermission> =
  s.enumOf<EffectivePermission>(EffectivePermission);
