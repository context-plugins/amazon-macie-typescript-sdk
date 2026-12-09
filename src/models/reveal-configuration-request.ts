import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revealConfigurationSchema, type RevealConfiguration } from "./reveal-configuration.js";
import {
  updateRetrievalConfigurationSchema,
  type UpdateRetrievalConfiguration,
} from "./update-retrieval-configuration.js";

export type RevealConfigurationRequest = {
  configuration: RevealConfiguration;
  retrievalConfiguration?: UpdateRetrievalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revealConfigurationRequestSchema: Schema<RevealConfigurationRequest> =
  s.object<RevealConfigurationRequest>(
    {
      configuration: revealConfigurationSchema,
      retrievalConfiguration: s.optional(s.lazy(() => updateRetrievalConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
