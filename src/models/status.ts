import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the account as the delegated Amazon Macie administrator account for the
 * organization.
 */
export const Status = {
  Enabled: "ENABLED",
  DisablingInProgress: "DISABLING_IN_PROGRESS",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
