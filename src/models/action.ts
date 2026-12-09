import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that's performed on findings that match the filter criteria. Possible values are:
 * ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on
 * the findings.
 */
export const Action = {
  Archive: "ARCHIVE",
  Noop: "NOOP",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
