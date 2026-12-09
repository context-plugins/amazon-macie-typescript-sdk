import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type FindingsFilterListItem = {
  /**
   * The action that's performed on findings that match the filter criteria. Possible values are:
   * ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on
   * the findings.
   */
  action?: Action;
  /** The Amazon Resource Name (ARN) of the filter. */
  arn?: string;
  /** The unique identifier for the filter. */
  id?: string;
  /** The custom name of the filter. */
  name?: string;
  /**
   * A map of key-value pairs that specifies which tags (keys and values) are associated with the
   * filter.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsFilterListItemSchema: Schema<FindingsFilterListItem> = s.object<FindingsFilterListItem>(
  {
    action: s.optional(s.lazy(() => actionSchema)),
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
