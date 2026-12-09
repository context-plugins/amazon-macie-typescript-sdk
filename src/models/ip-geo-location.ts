import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpGeoLocation = {
  /** The latitude coordinate of the location, rounded to four decimal places. */
  lat?: number;
  /** The longitude coordinate of the location, rounded to four decimal places. */
  lon?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipGeoLocationSchema: Schema<IpGeoLocation> = s.object<IpGeoLocation>(
  {
    lat: s.optional(s.float64()),
    lon: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
