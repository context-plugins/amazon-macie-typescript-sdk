import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionFindingsfiltersRequestSchema,
  type ActionFindingsfiltersRequest,
} from "./action-findingsfilters-request.js";
import { findingCriteriaSchema, type FindingCriteria } from "./finding-criteria.js";

export type FindingsfiltersRequest = {
  /**
   * The action to perform on findings that match the filter criteria (findingCriteria). Valid
   * values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform
   * any action on the findings.
   */
  action: ActionFindingsfiltersRequest;
  /** A unique, case-sensitive token that you provide to ensure the idempotency of the request. */
  clientToken?: string;
  /**
   * A custom description of the filter. The description can contain as many as 512 characters. We
   * strongly recommend that you avoid including any sensitive data in the description of a filter.
   * Other users of your account might be able to see this description, depending on the actions
   * that they're allowed to perform in Amazon Macie.
   */
  description?: string;
  findingCriteria: FindingCriteria;
  /**
   * A custom name for the filter. The name must contain at least 3 characters and can contain as
   * many as 64 characters. We strongly recommend that you avoid including any sensitive data in the
   * name of a filter. Other users of your account might be able to see this name, depending on the
   * actions that they're allowed to perform in Amazon Macie.
   */
  name: string;
  /**
   * The position of the filter in the list of saved filters on the Amazon Macie console. This value
   * also determines the order in which the filter is applied to findings, relative to other filters
   * that are also applied to the findings.
   */
  position?: number;
  /**
   * A map of key-value pairs that specifies the tags to associate with the filter. A findings
   * filter can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag
   * value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is
   * 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsfiltersRequestSchema: Schema<FindingsfiltersRequest> = s.object<FindingsfiltersRequest>(
  {
    action: actionFindingsfiltersRequestSchema,
    clientToken: s.optional(s.string()),
    description: s.optional(s.string()),
    findingCriteria: findingCriteriaSchema,
    name: s.string(),
    position: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
