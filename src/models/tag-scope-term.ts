import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparatorTagScopeTermSchema, type ComparatorTagScopeTerm } from "./comparator-tag-scope-term.js";
import { tagValuePairSchema, type TagValuePair } from "./tag-value-pair.js";
import { targetSchema, type Target } from "./target.js";

export type TagScopeTerm = {
  /** The operator to use in the condition. Valid values are EQ (equals) or NE (not equals). */
  comparator?: ComparatorTagScopeTerm;
  /** The object property to use in the condition. The only valid value is TAG. */
  key?: string;
  /**
   * The tag keys or tag key and value pairs to use in the condition. To specify only tag keys in a
   * condition, specify the keys in this array and set the value for each associated tag value to an
   * empty string.
   */
  tagValues?: TagValuePair[];
  /** The type of object to apply the condition to. */
  target?: Target;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagScopeTermSchema: Schema<TagScopeTerm> = s.object<TagScopeTerm>(
  {
    comparator: s.optional(s.lazy(() => comparatorTagScopeTermSchema)),
    key: s.optional(s.string()),
    tagValues: s.optional(s.array(s.lazy(() => tagValuePairSchema))),
    target: s.optional(s.lazy(() => targetSchema)),
  },
  { additionalProperties: s.json() },
);
