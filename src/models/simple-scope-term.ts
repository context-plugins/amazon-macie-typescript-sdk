import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparatorSimpleScopeTermSchema,
  type ComparatorSimpleScopeTerm,
} from "./comparator-simple-scope-term.js";
import { keySimpleScopeTermSchema, type KeySimpleScopeTerm } from "./key-simple-scope-term.js";

export type SimpleScopeTerm = {
  /**
   * The operator to use in the condition. Valid values for each supported property (key) are:
   * OBJECT_EXTENSION - EQ (equals) or NE (not equals) OBJECT_KEY - STARTS_WITH
   * OBJECT_LAST_MODIFIED_DATE - EQ (equals), GT (greater than), GTE (greater than or equals), LT
   * (less than), LTE (less than or equals), or NE (not equals) OBJECT_SIZE - EQ (equals), GT
   * (greater than), GTE (greater than or equals), LT (less than), LTE (less than or equals), or NE
   * (not equals)
   */
  comparator?: ComparatorSimpleScopeTerm;
  /** The object property to use in the condition. */
  key?: KeySimpleScopeTerm;
  /**
   * An array that lists the values to use in the condition. If the value for the key property is
   * OBJECT_EXTENSION or OBJECT_KEY, this array can specify multiple values and Amazon Macie uses OR
   * logic to join the values. Otherwise, this array can specify only one value. Valid values for
   * each supported property (key) are: OBJECT_EXTENSION - A string that represents the file name
   * extension of an object. For example: docx or pdf OBJECT_KEY - A string that represents the key
   * prefix (folder name or path) of an object. For example: logs or awslogs/eventlogs. This value
   * applies a condition to objects whose
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const simpleScopeTermSchema: Schema<SimpleScopeTerm> = s.object<SimpleScopeTerm>(
  {
    comparator: s.optional(s.lazy(() => comparatorSimpleScopeTermSchema)),
    key: s.optional(s.lazy(() => keySimpleScopeTermSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
