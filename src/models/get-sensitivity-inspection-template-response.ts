import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sensitivityInspectionTemplateExcludesSchema,
  type SensitivityInspectionTemplateExcludes,
} from "./sensitivity-inspection-template-excludes.js";
import {
  sensitivityInspectionTemplateIncludesSchema,
  type SensitivityInspectionTemplateIncludes,
} from "./sensitivity-inspection-template-includes.js";

export type GetSensitivityInspectionTemplateResponse = {
  /** The custom description of the template. */
  description?: string;
  excludes?: SensitivityInspectionTemplateExcludes;
  includes?: SensitivityInspectionTemplateIncludes;
  /** The name of the template: automated-sensitive-data-discovery. */
  name?: string;
  /** The unique identifier for the template. */
  sensitivityInspectionTemplateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSensitivityInspectionTemplateResponseSchema: Schema<GetSensitivityInspectionTemplateResponse> =
  s.object<GetSensitivityInspectionTemplateResponse>(
    {
      description: s.optional(s.string()),
      excludes: s.optional(s.lazy(() => sensitivityInspectionTemplateExcludesSchema)),
      includes: s.optional(s.lazy(() => sensitivityInspectionTemplateIncludesSchema)),
      name: s.optional(s.string()),
      sensitivityInspectionTemplateId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
