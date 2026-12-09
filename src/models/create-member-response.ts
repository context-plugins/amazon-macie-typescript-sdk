import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateMemberResponse = {
  /**
   * The Amazon Resource Name (ARN) of the account that was associated with the administrator
   * account.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMemberResponseSchema: Schema<CreateMemberResponse> = s.object<CreateMemberResponse>(
  {
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
