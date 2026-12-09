import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The selection type that determines which managed data identifiers the job uses when it analyzes
 * data. Possible values are: ALL - Use all managed data identifiers. EXCLUDE - Use all managed data
 * identifiers except the ones specified by the managedDataIdentifierIds property. INCLUDE - Use
 * only the managed data identifiers specified by the managedDataIdentifierIds property. NONE -
 * Don't use any managed data identifiers. Use only custom data identifiers
 * (customDataIdentifierIds). RECOMMENDED (default) - Use the recommended set of managed data
 * identifiers. If this value is null, the job uses the re
 */
export const ManagedDataIdentifierSelector = {
  All: "ALL",
  Exclude: "EXCLUDE",
  Include: "INCLUDE",
  None: "NONE",
  Recommended: "RECOMMENDED",
} as const;
export type ManagedDataIdentifierSelector =
  | (typeof ManagedDataIdentifierSelector)[keyof typeof ManagedDataIdentifierSelector]
  | (string & {});

export const managedDataIdentifierSelectorSchema: EnumSchema<ManagedDataIdentifierSelector> =
  s.enumOf<ManagedDataIdentifierSelector>(ManagedDataIdentifierSelector);
