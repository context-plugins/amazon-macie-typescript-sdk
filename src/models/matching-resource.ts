import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchingBucketSchema, type MatchingBucket } from "./matching-bucket.js";

export type MatchingResource = {
  matchingBucket?: MatchingBucket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchingResourceSchema: Schema<MatchingResource> = s.object<MatchingResource>(
  {
    matchingBucket: s.optional(s.lazy(() => matchingBucketSchema)),
  },
  { additionalProperties: s.json() },
);
