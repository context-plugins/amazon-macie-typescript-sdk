import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retrievalConfigurationSchema, type RetrievalConfiguration } from "./retrieval-configuration.js";
import { revealConfigurationSchema, type RevealConfiguration } from "./reveal-configuration.js";

export type GetRevealConfigurationResponse = {
  configuration?: RevealConfiguration;
  retrievalConfiguration?: RetrievalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRevealConfigurationResponseSchema: Schema<GetRevealConfigurationResponse> =
  s.object<GetRevealConfigurationResponse>(
    {
      configuration: s.optional(s.lazy(() => revealConfigurationSchema)),
      retrievalConfiguration: s.optional(s.lazy(() => retrievalConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
