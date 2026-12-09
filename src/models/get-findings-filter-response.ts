import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGetFindingsFilterResponseSchema,
  type ActionGetFindingsFilterResponse,
} from "./action-get-findings-filter-response.js";
import { findingCriteriaSchema, type FindingCriteria } from "./finding-criteria.js";

export type GetFindingsFilterResponse = {
  /**
   * The action that's performed on findings that match the filter criteria (findingCriteria).
   * Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't
   * perform any action on the findings.
   */
  action?: ActionGetFindingsFilterResponse;
  /** The Amazon Resource Name (ARN) of the filter. */
  arn?: string;
  /** The custom description of the filter. */
  description?: string;
  findingCriteria?: FindingCriteria;
  /** The unique identifier for the filter. */
  id?: string;
  /** The custom name of the filter. */
  name?: string;
  /**
   * The position of the filter in the list of saved filters on the Amazon Macie console. This value
   * also determines the order in which the filter is applied to findings, relative to other filters
   * that are also applied to the findings.
   */
  position?: number;
  /**
   * A map of key-value pairs that specifies which tags (keys and values) are associated with the
   * filter.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingsFilterResponseSchema: Schema<GetFindingsFilterResponse> =
  s.object<GetFindingsFilterResponse>(
    {
      action: s.optional(s.lazy(() => actionGetFindingsFilterResponseSchema)),
      arn: s.optional(s.string()),
      description: s.optional(s.string()),
      findingCriteria: s.optional(s.lazy(() => findingCriteriaSchema)),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      position: s.optional(s.int()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
