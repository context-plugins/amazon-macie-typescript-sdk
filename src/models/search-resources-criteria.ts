import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchResourcesSimpleCriterionSchema,
  type SearchResourcesSimpleCriterion,
} from "./search-resources-simple-criterion.js";
import {
  searchResourcesTagCriterionSchema,
  type SearchResourcesTagCriterion,
} from "./search-resources-tag-criterion.js";

export type SearchResourcesCriteria = {
  simpleCriterion?: SearchResourcesSimpleCriterion;
  tagCriterion?: SearchResourcesTagCriterion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourcesCriteriaSchema: Schema<SearchResourcesCriteria> =
  s.object<SearchResourcesCriteria>(
    {
      simpleCriterion: s.optional(s.lazy(() => searchResourcesSimpleCriterionSchema)),
      tagCriterion: s.optional(s.lazy(() => searchResourcesTagCriterionSchema)),
    },
    { additionalProperties: s.json() },
  );
