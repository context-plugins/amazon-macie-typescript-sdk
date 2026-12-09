import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeAmazonMacie2InvitationsApiSchema,
  type ErrorCodeAmazonMacie2InvitationsApi,
} from "./error-code-amazon-macie2-invitations-api.js";

export type UnprocessedAccount = {
  /** The Amazon Web Services account ID for the account that the request applies to. */
  accountId?: string;
  /** The source of the issue or delay in processing the request. */
  errorCode?: ErrorCodeAmazonMacie2InvitationsApi;
  /** The reason why the request hasn't been processed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedAccountSchema: Schema<UnprocessedAccount> = s.object<UnprocessedAccount>(
  {
    accountId: s.optional(s.string()),
    errorCode: s.optional(s.lazy(() => errorCodeAmazonMacie2InvitationsApiSchema)),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
