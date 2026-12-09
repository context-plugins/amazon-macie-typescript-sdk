import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainDetailsSchema, type DomainDetails } from "./domain-details.js";
import { ipAddressDetailsSchema, type IpAddressDetails } from "./ip-address-details.js";
import { userIdentitySchema, type UserIdentity } from "./user-identity.js";

export type FindingActor = {
  domainDetails?: DomainDetails;
  ipAddressDetails?: IpAddressDetails;
  userIdentity?: UserIdentity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingActorSchema: Schema<FindingActor> = s.object<FindingActor>(
  {
    domainDetails: s.optional(s.lazy(() => domainDetailsSchema)),
    ipAddressDetails: s.optional(s.lazy(() => ipAddressDetailsSchema)),
    userIdentity: s.optional(s.lazy(() => userIdentitySchema)),
  },
  { additionalProperties: s.json() },
);
