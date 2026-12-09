import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityHubConfigurationSchema,
  type SecurityHubConfiguration,
} from "./security-hub-configuration.js";

export type GetFindingsPublicationConfigurationResponse = {
  securityHubConfiguration?: SecurityHubConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingsPublicationConfigurationResponseSchema: Schema<GetFindingsPublicationConfigurationResponse> =
  s.object<GetFindingsPublicationConfigurationResponse>(
    {
      securityHubConfiguration: s.optional(s.lazy(() => securityHubConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
