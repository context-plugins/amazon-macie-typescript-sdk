import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowListCriteriaSchema, type AllowListCriteria } from "./allow-list-criteria.js";

export type AllowListsRequest = {
  /** A unique, case-sensitive token that you provide to ensure the idempotency of the request. */
  clientToken: string;
  criteria: AllowListCriteria;
  /**
   * A custom description of the allow list. The description can contain as many as 512 characters.
   */
  description?: string;
  /** A custom name for the allow list. The name can contain as many as 128 characters. */
  name: string;
  /**
   * A map of key-value pairs that specifies the tags to associate with the allow list. An allow
   * list can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value.
   * The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256
   * characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowListsRequestSchema: Schema<AllowListsRequest> = s.object<AllowListsRequest>(
  {
    clientToken: s.string(),
    criteria: allowListCriteriaSchema,
    description: s.optional(s.string()),
    name: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
