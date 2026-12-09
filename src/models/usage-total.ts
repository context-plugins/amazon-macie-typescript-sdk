import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencySchema, type Currency } from "./currency.js";
import {
  typeAmazonMacie2UsageApiSchema,
  type TypeAmazonMacie2UsageApi,
} from "./type-amazon-macie2-usage-api.js";

export type UsageTotal = {
  /** The type of currency that the value for the metric (estimatedCost) is reported in. */
  currency?: Currency;
  /** The estimated value for the metric. */
  estimatedCost?: string;
  /**
   * The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects
   * for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3
   * objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3
   * buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.
   */
  type?: TypeAmazonMacie2UsageApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageTotalSchema: Schema<UsageTotal> = s.object<UsageTotal>(
  {
    currency: s.optional(s.lazy(() => currencySchema)),
    estimatedCost: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAmazonMacie2UsageApiSchema)),
  },
  { additionalProperties: s.json() },
);
