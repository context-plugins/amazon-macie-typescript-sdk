import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessControlList = {
  /**
   * Specifies whether the ACL grants the general public with read access permissions for the
   * bucket.
   */
  allowsPublicReadAccess?: boolean;
  /**
   * Specifies whether the ACL grants the general public with write access permissions for the
   * bucket.
   */
  allowsPublicWriteAccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessControlListSchema: Schema<AccessControlList> = s.object<AccessControlList>(
  {
    allowsPublicReadAccess: s.optional(s.boolean()),
    allowsPublicWriteAccess: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
