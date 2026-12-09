import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpOwner = {
  /** The autonomous system number (ASN) for the autonomous system that included the IP address. */
  asn?: string;
  /**
   * The organization identifier that's associated with the autonomous system number (ASN) for the
   * autonomous system that included the IP address.
   */
  asnOrg?: string;
  /** The name of the internet service provider (ISP) that owned the IP address. */
  isp?: string;
  /** The name of the organization that owned the IP address. */
  org?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipOwnerSchema: Schema<IpOwner> = s.object<IpOwner>(
  {
    asn: s.optional(s.string()),
    asnOrg: s.optional(s.string()),
    isp: s.optional(s.string()),
    org: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
