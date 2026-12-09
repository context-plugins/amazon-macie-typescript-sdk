import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Statistics = {
  /** The approximate number of objects that the job has yet to process during its current run. */
  approximateNumberOfObjectsToProcess?: number;
  /** The number of times that the job has run. */
  numberOfRuns?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statisticsSchema: Schema<Statistics> = s.object<Statistics>(
  {
    approximateNumberOfObjectsToProcess: s.optional(s.float64()),
    numberOfRuns: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
