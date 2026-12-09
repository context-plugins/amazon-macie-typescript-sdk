import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sensitivityAggregationsSchema, type SensitivityAggregations } from "./sensitivity-aggregations.js";

export type BucketStatisticsBySensitivity = {
  classificationError?: SensitivityAggregations;
  notClassified?: SensitivityAggregations;
  notSensitive?: SensitivityAggregations;
  sensitive?: SensitivityAggregations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketStatisticsBySensitivitySchema: Schema<BucketStatisticsBySensitivity> =
  s.object<BucketStatisticsBySensitivity>(
    {
      classificationError: s.optional(s.lazy(() => sensitivityAggregationsSchema)),
      notClassified: s.optional(s.lazy(() => sensitivityAggregationsSchema)),
      notSensitive: s.optional(s.lazy(() => sensitivityAggregationsSchema)),
      sensitive: s.optional(s.lazy(() => sensitivityAggregationsSchema)),
    },
    { additionalProperties: s.json() },
  );
