import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that's performed on findings that match the filter criteria (findingCriteria).
 * Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't
 * perform any action on the findings.
 */
export const ActionGetFindingsFilterResponse = {
  Archive: "ARCHIVE",
  Noop: "NOOP",
} as const;
export type ActionGetFindingsFilterResponse =
  | (typeof ActionGetFindingsFilterResponse)[keyof typeof ActionGetFindingsFilterResponse]
  | (string & {});

export const actionGetFindingsFilterResponseSchema: EnumSchema<ActionGetFindingsFilterResponse> =
  s.enumOf<ActionGetFindingsFilterResponse>(ActionGetFindingsFilterResponse);
