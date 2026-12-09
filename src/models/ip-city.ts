import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpCity = {
  /** The name of the city. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipCitySchema: Schema<IpCity> = s.object<IpCity>(
  {
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
