import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { simpleCriterionForJobSchema, type SimpleCriterionForJob } from "./simple-criterion-for-job.js";
import { tagCriterionForJobSchema, type TagCriterionForJob } from "./tag-criterion-for-job.js";

export type CriteriaForJob = {
  simpleCriterion?: SimpleCriterionForJob;
  tagCriterion?: TagCriterionForJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const criteriaForJobSchema: Schema<CriteriaForJob> = s.object<CriteriaForJob>(
  {
    simpleCriterion: s.optional(s.lazy(() => simpleCriterionForJobSchema)),
    tagCriterion: s.optional(s.lazy(() => tagCriterionForJobSchema)),
  },
  { additionalProperties: s.json() },
);
