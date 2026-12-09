import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipCitySchema, type IpCity } from "./ip-city.js";
import { ipCountrySchema, type IpCountry } from "./ip-country.js";
import { ipGeoLocationSchema, type IpGeoLocation } from "./ip-geo-location.js";
import { ipOwnerSchema, type IpOwner } from "./ip-owner.js";

export type IpAddressDetails = {
  /** The Internet Protocol version 4 (IPv4) address of the device. */
  ipAddressV4?: string;
  ipCity?: IpCity;
  ipCountry?: IpCountry;
  ipGeoLocation?: IpGeoLocation;
  ipOwner?: IpOwner;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipAddressDetailsSchema: Schema<IpAddressDetails> = s.object<IpAddressDetails>(
  {
    ipAddressV4: s.optional(s.string()),
    ipCity: s.optional(s.lazy(() => ipCitySchema)),
    ipCountry: s.optional(s.lazy(() => ipCountrySchema)),
    ipGeoLocation: s.optional(s.lazy(() => ipGeoLocationSchema)),
    ipOwner: s.optional(s.lazy(() => ipOwnerSchema)),
  },
  { additionalProperties: s.json() },
);
