import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  criterionAdditionalPropertiesSchema,
  type CriterionAdditionalProperties,
} from "./criterion-additional-properties.js";

export type FindingCriteria = {
  /**
   * A condition that specifies the property, operator, and one or more values to use to filter the
   * results.
   */
  criterion?: Record<string, CriterionAdditionalProperties>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingCriteriaSchema: Schema<FindingCriteria> = s.object<FindingCriteria>(
  {
    criterion: s.optional(
      s.record(
        s.string(),
        s.lazy(() => criterionAdditionalPropertiesSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
