import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupCount = {
  /** The total number of findings in the group of query results. */
  count?: number;
  /**
   * The name of the property that defines the group in the query results, as specified by the
   * groupBy property in the query request.
   */
  groupKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupCountSchema: Schema<GroupCount> = s.object<GroupCount>(
  {
    count: s.optional(s.int()),
    groupKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
