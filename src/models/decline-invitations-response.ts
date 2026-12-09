import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type DeclineInvitationsResponse = {
  /**
   * An array of objects, one for each account whose invitation hasn't been declined. Each object
   * identifies the account and explains why the request hasn't been processed for that account.
   */
  unprocessedAccounts?: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const declineInvitationsResponseSchema: Schema<DeclineInvitationsResponse> =
  s.object<DeclineInvitationsResponse>(
    {
      unprocessedAccounts: s.optional(s.array(s.lazy(() => unprocessedAccountSchema))),
    },
    { additionalProperties: s.json() },
  );
