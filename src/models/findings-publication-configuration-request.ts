import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityHubConfigurationSchema,
  type SecurityHubConfiguration,
} from "./security-hub-configuration.js";

export type FindingsPublicationConfigurationRequest = {
  /** A unique, case-sensitive token that you provide to ensure the idempotency of the request. */
  clientToken?: string;
  securityHubConfiguration?: SecurityHubConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsPublicationConfigurationRequestSchema: Schema<FindingsPublicationConfigurationRequest> =
  s.object<FindingsPublicationConfigurationRequest>(
    {
      clientToken: s.optional(s.string()),
      securityHubConfiguration: s.optional(s.lazy(() => securityHubConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
