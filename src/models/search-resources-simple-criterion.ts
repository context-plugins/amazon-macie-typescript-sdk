import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparatorSchema, type Comparator } from "./comparator.js";
import { keySchema, type Key } from "./key.js";

export type SearchResourcesSimpleCriterion = {
  /** The operator to use in the condition. Valid values are EQ (equals) and NE (not equals). */
  comparator?: Comparator;
  /** The property to use in the condition. */
  key?: Key;
  /**
   * An array that lists one or more values to use in the condition. If you specify multiple values,
   * Amazon Macie uses OR logic to join the values. Valid values for each supported property (key)
   * are: ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services
   * account that owns the resource. AUTOMATED_DISCOVERY_MONITORING_STATUS - A string that
   * represents an enumerated value that Macie defines for the
   * BucketMetadata.automatedDiscoveryMonitoringStatus property of an S3 bucket.
   * S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie
   * defines
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourcesSimpleCriterionSchema: Schema<SearchResourcesSimpleCriterion> =
  s.object<SearchResourcesSimpleCriterion>(
    {
      comparator: s.optional(s.lazy(() => comparatorSchema)),
      key: s.optional(s.lazy(() => keySchema)),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
