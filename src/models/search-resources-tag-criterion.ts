import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparatorSchema, type Comparator } from "./comparator.js";
import {
  searchResourcesTagCriterionPairSchema,
  type SearchResourcesTagCriterionPair,
} from "./search-resources-tag-criterion-pair.js";

export type SearchResourcesTagCriterion = {
  /** The operator to use in the condition. Valid values are EQ (equals) and NE (not equals). */
  comparator?: Comparator;
  /** The tag keys, tag values, or tag key and value pairs to use in the condition. */
  tagValues?: SearchResourcesTagCriterionPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourcesTagCriterionSchema: Schema<SearchResourcesTagCriterion> =
  s.object<SearchResourcesTagCriterion>(
    {
      comparator: s.optional(s.lazy(() => comparatorSchema)),
      tagValues: s.optional(s.array(s.lazy(() => searchResourcesTagCriterionPairSchema))),
    },
    { additionalProperties: s.json() },
  );
