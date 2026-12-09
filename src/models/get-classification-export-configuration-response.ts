import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  classificationExportConfigurationSchema,
  type ClassificationExportConfiguration,
} from "./classification-export-configuration.js";

export type GetClassificationExportConfigurationResponse = {
  configuration?: ClassificationExportConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClassificationExportConfigurationResponseSchema: Schema<GetClassificationExportConfigurationResponse> =
  s.object<GetClassificationExportConfigurationResponse>(
    {
      configuration: s.optional(s.lazy(() => classificationExportConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
