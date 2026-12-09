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

export type TemplatesSensitivityInspectionsRequest = {
  /**
   * A custom description of the template. The description can contain as many as 200 characters.
   */
  description?: string;
  excludes?: SensitivityInspectionTemplateExcludes;
  includes?: SensitivityInspectionTemplateIncludes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templatesSensitivityInspectionsRequestSchema: Schema<TemplatesSensitivityInspectionsRequest> =
  s.object<TemplatesSensitivityInspectionsRequest>(
    {
      description: s.optional(s.string()),
      excludes: s.optional(s.lazy(() => sensitivityInspectionTemplateExcludesSchema)),
      includes: s.optional(s.lazy(() => sensitivityInspectionTemplateIncludesSchema)),
    },
    { additionalProperties: s.json() },
  );
