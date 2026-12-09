import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobScopeTermSchema, type JobScopeTerm } from "./job-scope-term.js";

export type JobScopingBlock = {
  /**
   * An array of conditions, one for each property- or tag-based condition that determines which
   * objects to include or exclude from the job. If you specify more than one condition, Amazon
   * Macie uses AND logic to join the conditions.
   */
  and?: JobScopeTerm[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobScopingBlockSchema: Schema<JobScopingBlock> = s.object<JobScopingBlock>(
  {
    and: s.optional(s.array(s.lazy(() => jobScopeTermSchema))),
  },
  { additionalProperties: s.json() },
);
