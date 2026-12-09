import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountDetail = {
  /** The Amazon Web Services account ID for the account. */
  accountId: string;
  /** The email address for the account. */
  email: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountDetailSchema: Schema<AccountDetail> = s.object<AccountDetail>(
  {
    accountId: s.string(),
    email: s.string(),
  },
  { additionalProperties: s.json() },
);
