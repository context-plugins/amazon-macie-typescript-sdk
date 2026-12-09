import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatasourcesS3StatisticsRequest = {
  /** The unique identifier for the Amazon Web Services account. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasourcesS3StatisticsRequestSchema: Schema<DatasourcesS3StatisticsRequest> =
  s.object<DatasourcesS3StatisticsRequest>(
    {
      accountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
