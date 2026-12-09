import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property to use to filter the results. */
export const KeyListJobsFilterTerm = {
  JobType: "jobType",
  JobStatus: "jobStatus",
  CreatedAt: "createdAt",
  Name: "name",
} as const;
export type KeyListJobsFilterTerm =
  | (typeof KeyListJobsFilterTerm)[keyof typeof KeyListJobsFilterTerm]
  | (string & {});

export const keyListJobsFilterTermSchema: EnumSchema<KeyListJobsFilterTerm> =
  s.enumOf<KeyListJobsFilterTerm>(KeyListJobsFilterTerm);
