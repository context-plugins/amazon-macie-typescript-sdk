import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SensitivityInspectionTemplateIncludes = {
  /** An array of unique identifiers, one for each allow list to include. */
  allowListIds?: string[];
  /** An array of unique identifiers, one for each custom data identifier to include. */
  customDataIdentifierIds?: string[];
  /**
   * An array of unique identifiers, one for each managed data identifier to include. Amazon Macie
   * uses these managed data identifiers in addition to managed data identifiers that are
   * subsequently released and recommended for automated sensitive data discovery. To retrieve a
   * list of valid values for the managed data identifiers that are currently available, use the
   * ListManagedDataIdentifiers operation.
   */
  managedDataIdentifierIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sensitivityInspectionTemplateIncludesSchema: Schema<SensitivityInspectionTemplateIncludes> =
  s.object<SensitivityInspectionTemplateIncludes>(
    {
      allowListIds: s.optional(s.array(s.string())),
      customDataIdentifierIds: s.optional(s.array(s.string())),
      managedDataIdentifierIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
