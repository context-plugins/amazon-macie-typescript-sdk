import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relationshipStatusAmazonMacie2MembersApiSchema,
  type RelationshipStatusAmazonMacie2MembersApi,
} from "./relationship-status-amazon-macie2-members-api.js";

export type GetMemberResponse = {
  /** The Amazon Web Services account ID for the account. */
  accountId?: string;
  /** The Amazon Web Services account ID for the administrator account. */
  administratorAccountId?: string;
  /** The Amazon Resource Name (ARN) of the account. */
  arn?: string;
  /**
   * The email address for the account. This value is null if the account is associated with the
   * administrator account through Organizations.
   */
  email?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership
   * invitation was last sent to the account. This value is null if a Macie membership invitation
   * hasn't been sent to the account.
   */
  invitedAt?: Date;
  /**
   * (Deprecated) The Amazon Web Services account ID for the administrator account. This property
   * has been replaced by the administratorAccountId property and is retained only for backward
   * compatibility.
   */
  masterAccountId?: string;
  /** The current status of the relationship between the account and the administrator account. */
  relationshipStatus?: RelationshipStatusAmazonMacie2MembersApi;
  /**
   * A map of key-value pairs that specifies which tags (keys and values) are associated with the
   * account in Amazon Macie.
   */
  tags?: Record<string, string>;
  /**
   * The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status
   * of the relationship between the account and the administrator account.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMemberResponseSchema: Schema<GetMemberResponse> = s.object<GetMemberResponse>(
  {
    accountId: s.optional(s.string()),
    administratorAccountId: s.optional(s.string()),
    arn: s.optional(s.string()),
    email: s.optional(s.string()),
    invitedAt: s.optional(s.dateTime()),
    masterAccountId: s.optional(s.string()),
    relationshipStatus: s.optional(s.lazy(() => relationshipStatusAmazonMacie2MembersApiSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
