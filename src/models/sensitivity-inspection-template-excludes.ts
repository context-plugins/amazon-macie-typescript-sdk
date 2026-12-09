import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SensitivityInspectionTemplateExcludes = {
  /**
   * An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a
   * list of valid values, use the ListManagedDataIdentifiers operation.
   */
  managedDataIdentifierIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sensitivityInspectionTemplateExcludesSchema: Schema<SensitivityInspectionTemplateExcludes> =
  s.object<SensitivityInspectionTemplateExcludes>(
    {
      managedDataIdentifierIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
