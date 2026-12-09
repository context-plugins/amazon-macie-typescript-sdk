import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFindingsFilterResponse = {
  /** The Amazon Resource Name (ARN) of the filter that was created. */
  arn?: string;
  /** The unique identifier for the filter that was created. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFindingsFilterResponseSchema: Schema<CreateFindingsFilterResponse> =
  s.object<CreateFindingsFilterResponse>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
