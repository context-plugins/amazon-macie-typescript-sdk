import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether automated sensitive data discovery is enabled automatically for accounts in the
 * organization. Possible values are: ALL, enable it for all existing accounts and new member
 * accounts; NEW, enable it only for new member accounts; and, NONE, don't enable it for any
 * accounts.
 */
export const AutoEnableOrganizationMembers = {
  All: "ALL",
  New: "NEW",
  None: "NONE",
} as const;
export type AutoEnableOrganizationMembers =
  | (typeof AutoEnableOrganizationMembers)[keyof typeof AutoEnableOrganizationMembers]
  | (string & {});

export const autoEnableOrganizationMembersSchema: EnumSchema<AutoEnableOrganizationMembers> =
  s.enumOf<AutoEnableOrganizationMembers>(AutoEnableOrganizationMembers);
