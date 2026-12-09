import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparatorAmazonMacie2JobsApiSchema,
  type ComparatorAmazonMacie2JobsApi,
} from "./comparator-amazon-macie2-jobs-api.js";
import { tagCriterionPairForJobSchema, type TagCriterionPairForJob } from "./tag-criterion-pair-for-job.js";

export type TagCriterionForJob = {
  /** The operator to use in the condition. Valid values are EQ (equals) and NE (not equals). */
  comparator?: ComparatorAmazonMacie2JobsApi;
  /** The tag keys, tag values, or tag key and value pairs to use in the condition. */
  tagValues?: TagCriterionPairForJob[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagCriterionForJobSchema: Schema<TagCriterionForJob> = s.object<TagCriterionForJob>(
  {
    comparator: s.optional(s.lazy(() => comparatorAmazonMacie2JobsApiSchema)),
    tagValues: s.optional(s.array(s.lazy(() => tagCriterionPairForJobSchema))),
  },
  { additionalProperties: s.json() },
);
