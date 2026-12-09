import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowListCriteriaSchema, type AllowListCriteria } from "./allow-list-criteria.js";

export type AllowListsRequestUpdateAllowList = {
  criteria: AllowListCriteria;
  /**
   * A custom description of the allow list. The description can contain as many as 512 characters.
   */
  description?: string;
  /** A custom name for the allow list. The name can contain as many as 128 characters. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowListsRequestUpdateAllowListSchema: Schema<AllowListsRequestUpdateAllowList> =
  s.object<AllowListsRequestUpdateAllowList>(
    {
      criteria: allowListCriteriaSchema,
      description: s.optional(s.string()),
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
