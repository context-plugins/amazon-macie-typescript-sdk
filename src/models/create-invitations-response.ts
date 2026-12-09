import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type CreateInvitationsResponse = {
  /**
   * An array of objects, one for each account whose invitation hasn't been processed. Each object
   * identifies the account and explains why the invitation hasn't been processed for the account.
   */
  unprocessedAccounts?: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInvitationsResponseSchema: Schema<CreateInvitationsResponse> =
  s.object<CreateInvitationsResponse>(
    {
      unprocessedAccounts: s.optional(s.array(s.lazy(() => unprocessedAccountSchema))),
    },
    { additionalProperties: s.json() },
  );
