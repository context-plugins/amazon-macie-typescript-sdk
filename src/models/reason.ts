import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Reason = {
  ObjectExceedsSizeQuota: "OBJECT_EXCEEDS_SIZE_QUOTA",
  UnsupportedObjectType: "UNSUPPORTED_OBJECT_TYPE",
  UnsupportedFindingType: "UNSUPPORTED_FINDING_TYPE",
  InvalidClassificationResult: "INVALID_CLASSIFICATION_RESULT",
  ObjectUnavailable: "OBJECT_UNAVAILABLE",
  AccountNotInOrganization: "ACCOUNT_NOT_IN_ORGANIZATION",
  MissingGetMemberPermission: "MISSING_GET_MEMBER_PERMISSION",
  RoleTooPermissive: "ROLE_TOO_PERMISSIVE",
  MemberRoleTooPermissive: "MEMBER_ROLE_TOO_PERMISSIVE",
  InvalidResultSignature: "INVALID_RESULT_SIGNATURE",
  ResultNotSigned: "RESULT_NOT_SIGNED",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
