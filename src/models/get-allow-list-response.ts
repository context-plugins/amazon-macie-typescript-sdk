import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowListCriteriaSchema, type AllowListCriteria } from "./allow-list-criteria.js";
import { allowListStatusSchema, type AllowListStatus } from "./allow-list-status.js";

export type GetAllowListResponse = {
  /** The Amazon Resource Name (ARN) of the allow list. */
  arn?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the allow list was created in
   * Amazon Macie.
   */
  createdAt?: Date;
  criteria?: AllowListCriteria;
  /** The custom description of the allow list. */
  description?: string;
  /** The unique identifier for the allow list. */
  id?: string;
  /** The custom name of the allow list. */
  name?: string;
  status?: AllowListStatus;
  /**
   * A map of key-value pairs that specifies which tags (keys and values) are associated with the
   * allow list.
   */
  tags?: Record<string, string>;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were
   * most recently changed in Amazon Macie.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAllowListResponseSchema: Schema<GetAllowListResponse> = s.object<GetAllowListResponse>(
  {
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    criteria: s.optional(s.lazy(() => allowListCriteriaSchema)),
    description: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => allowListStatusSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
