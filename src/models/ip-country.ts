import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpCountry = {
  /**
   * The two-character code, in ISO 3166-1 alpha-2 format, for the country that the IP address
   * originated from. For example, US for the United States.
   */
  code?: string;
  /** The name of the country that the IP address originated from. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipCountrySchema: Schema<IpCountry> = s.object<IpCountry>(
  {
    code: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
