import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The selection type to apply when determining which managed data identifiers the job uses to
 * analyze data. Valid values are: ALL - Use all managed data identifiers. If you specify this
 * value, don't specify any values for the managedDataIdentifierIds property. EXCLUDE - Use all
 * managed data identifiers except the ones specified by the managedDataIdentifierIds property.
 * INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds
 * property. NONE - Don't use any managed data identifiers. If you specify this value, specify at
 * least one value for the customDataIdentifierI
 */
export const ManagedDataIdentifierSelectorJobsRequest = {
  All: "ALL",
  Exclude: "EXCLUDE",
  Include: "INCLUDE",
  None: "NONE",
  Recommended: "RECOMMENDED",
} as const;
export type ManagedDataIdentifierSelectorJobsRequest =
  | (typeof ManagedDataIdentifierSelectorJobsRequest)[keyof typeof ManagedDataIdentifierSelectorJobsRequest]
  | (string & {});

export const managedDataIdentifierSelectorJobsRequestSchema: EnumSchema<ManagedDataIdentifierSelectorJobsRequest> =
  s.enumOf<ManagedDataIdentifierSelectorJobsRequest>(ManagedDataIdentifierSelectorJobsRequest);
