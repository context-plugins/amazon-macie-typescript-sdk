import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionContextAttributes = {
  /** The date and time, in UTC and ISO 8601 format, when the credentials were issued. */
  creationDate?: Date;
  /**
   * Specifies whether the credentials were authenticated with a multi-factor authentication (MFA)
   * device.
   */
  mfaAuthenticated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionContextAttributesSchema: Schema<SessionContextAttributes> =
  s.object<SessionContextAttributes>(
    {
      creationDate: s.optional(s.dateTime()),
      mfaAuthenticated: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
