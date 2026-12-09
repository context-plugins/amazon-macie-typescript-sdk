import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criteriaForJobSchema, type CriteriaForJob } from "./criteria-for-job.js";

export type CriteriaBlockForJob = {
  /**
   * An array of conditions, one for each condition that determines which buckets to include or
   * exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to
   * join the conditions.
   */
  and?: CriteriaForJob[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const criteriaBlockForJobSchema: Schema<CriteriaBlockForJob> = s.object<CriteriaBlockForJob>(
  {
    and: s.optional(s.array(s.lazy(() => criteriaForJobSchema))),
  },
  { additionalProperties: s.json() },
);
