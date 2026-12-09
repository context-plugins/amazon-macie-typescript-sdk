import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchResourcesCriteriaSchema, type SearchResourcesCriteria } from "./search-resources-criteria.js";

export type SearchResourcesCriteriaBlock = {
  /**
   * An array of objects, one for each property- or tag-based condition that includes or excludes
   * resources from the query results. If you specify more than one condition, Amazon Macie uses AND
   * logic to join the conditions.
   */
  and?: SearchResourcesCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourcesCriteriaBlockSchema: Schema<SearchResourcesCriteriaBlock> =
  s.object<SearchResourcesCriteriaBlock>(
    {
      and: s.optional(s.array(s.lazy(() => searchResourcesCriteriaSchema))),
    },
    { additionalProperties: s.json() },
  );
