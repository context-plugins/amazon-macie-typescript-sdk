import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAllowListResponse = {
  /** The Amazon Resource Name (ARN) of the allow list. */
  arn?: string;
  /** The unique identifier for the allow list. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAllowListResponseSchema: Schema<CreateAllowListResponse> =
  s.object<CreateAllowListResponse>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
