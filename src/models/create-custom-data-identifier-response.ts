import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCustomDataIdentifierResponse = {
  /** The unique identifier for the custom data identifier that was created. */
  customDataIdentifierId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomDataIdentifierResponseSchema: Schema<CreateCustomDataIdentifierResponse> =
  s.object<CreateCustomDataIdentifierResponse>(
    {
      customDataIdentifierId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
