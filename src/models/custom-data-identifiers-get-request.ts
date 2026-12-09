import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDataIdentifiersGetRequest = {
  /**
   * An array of custom data identifier IDs, one for each custom data identifier to retrieve
   * information about.
   */
  ids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataIdentifiersGetRequestSchema: Schema<CustomDataIdentifiersGetRequest> =
  s.object<CustomDataIdentifiersGetRequest>(
    {
      ids: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
