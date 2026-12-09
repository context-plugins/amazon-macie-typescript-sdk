import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountDetailSchema, type AccountDetail } from "./account-detail.js";

export type MembersRequest = {
  account: AccountDetail;
  /**
   * A map of key-value pairs that specifies the tags to associate with the account in Amazon Macie.
   * An account can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag
   * value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is
   * 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membersRequestSchema: Schema<MembersRequest> = s.object<MembersRequest>(
  {
    account: accountDetailSchema,
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
