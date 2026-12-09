import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type AdminAccount = {
  /** The Amazon Web Services account ID for the account. */
  accountId?: string;
  /**
   * The current status of the account as the delegated Amazon Macie administrator account for the
   * organization.
   */
  status?: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminAccountSchema: Schema<AdminAccount> = s.object<AdminAccount>(
  {
    accountId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
  },
  { additionalProperties: s.json() },
);
