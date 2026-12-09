import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminConfigurationRequest = {
  /**
   * Specifies whether to enable Amazon Macie automatically for accounts that are added to the
   * organization in Organizations.
   */
  autoEnable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminConfigurationRequestSchema: Schema<AdminConfigurationRequest> =
  s.object<AdminConfigurationRequest>(
    {
      autoEnable: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
