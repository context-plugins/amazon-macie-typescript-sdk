import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchResourcesCriteriaBlockSchema,
  type SearchResourcesCriteriaBlock,
} from "./search-resources-criteria-block.js";

export type SearchResourcesBucketCriteria = {
  excludes?: SearchResourcesCriteriaBlock;
  includes?: SearchResourcesCriteriaBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourcesBucketCriteriaSchema: Schema<SearchResourcesBucketCriteria> =
  s.object<SearchResourcesBucketCriteria>(
    {
      excludes: s.optional(s.lazy(() => searchResourcesCriteriaBlockSchema)),
      includes: s.optional(s.lazy(() => searchResourcesCriteriaBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
