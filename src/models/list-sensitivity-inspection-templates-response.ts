import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sensitivityInspectionTemplatesEntrySchema,
  type SensitivityInspectionTemplatesEntry,
} from "./sensitivity-inspection-templates-entry.js";

export type ListSensitivityInspectionTemplatesResponse = {
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /**
   * An array that specifies the unique identifier and name of the sensitivity inspection template
   * for the account.
   */
  sensitivityInspectionTemplates?: SensitivityInspectionTemplatesEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSensitivityInspectionTemplatesResponseSchema: Schema<ListSensitivityInspectionTemplatesResponse> =
  s.object<ListSensitivityInspectionTemplatesResponse>(
    {
      nextToken: s.optional(s.string()),
      sensitivityInspectionTemplates: s.optional(
        s.array(s.lazy(() => sensitivityInspectionTemplatesEntrySchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
