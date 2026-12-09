import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminRequest = {
  /**
   * The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie
   * administrator account for the organization.
   */
  adminAccountId: string;
  /** A unique, case-sensitive token that you provide to ensure the idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminRequestSchema: Schema<AdminRequest> = s.object<AdminRequest>(
  {
    adminAccountId: s.string(),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
