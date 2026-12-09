import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to perform on findings that match the filter criteria (findingCriteria). Valid values
 * are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action
 * on the findings.
 */
export const ActionFindingsfiltersRequest = {
  Archive: "ARCHIVE",
  Noop: "NOOP",
} as const;
export type ActionFindingsfiltersRequest =
  | (typeof ActionFindingsfiltersRequest)[keyof typeof ActionFindingsfiltersRequest]
  | (string & {});

export const actionFindingsfiltersRequestSchema: EnumSchema<ActionFindingsfiltersRequest> =
  s.enumOf<ActionFindingsfiltersRequest>(ActionFindingsfiltersRequest);
