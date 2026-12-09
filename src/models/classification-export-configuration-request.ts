import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  classificationExportConfigurationSchema,
  type ClassificationExportConfiguration,
} from "./classification-export-configuration.js";

export type ClassificationExportConfigurationRequest = {
  configuration: ClassificationExportConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classificationExportConfigurationRequestSchema: Schema<ClassificationExportConfigurationRequest> =
  s.object<ClassificationExportConfigurationRequest>(
    {
      configuration: classificationExportConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
