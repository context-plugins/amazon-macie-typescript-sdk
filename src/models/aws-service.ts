import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsService = {
  /** The name of the Amazon Web Service that performed the action. */
  invokedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsServiceSchema: Schema<AwsService> = s.object<AwsService>(
  {
    invokedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
