import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonMacie2ResourceProfilesApiSchema,
  type TypeAmazonMacie2ResourceProfilesApi,
} from "./type-amazon-macie2-resource-profiles-api.js";

export type SuppressDataIdentifier = {
  /**
   * The unique identifier for the custom data identifier or managed data identifier that detected
   * the type of sensitive data to exclude from the score.
   */
  id?: string;
  /**
   * The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for
   * a custom data identifier; and, MANAGED, for a managed data identifier.
   */
  type?: TypeAmazonMacie2ResourceProfilesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suppressDataIdentifierSchema: Schema<SuppressDataIdentifier> = s.object<SuppressDataIdentifier>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAmazonMacie2ResourceProfilesApiSchema)),
  },
  { additionalProperties: s.json() },
);
