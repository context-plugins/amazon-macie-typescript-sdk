import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatisticsSchema, type ResourceStatistics } from "./resource-statistics.js";

export type GetResourceProfileResponse = {
  /**
   * The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently
   * recalculated sensitive data discovery statistics and details for the bucket. If the bucket's
   * sensitivity score is calculated automatically, this includes the score.
   */
  profileUpdatedAt?: Date;
  /**
   * The current sensitivity score for the bucket, ranging from -1 (classification error) to 100
   * (sensitive). By default, this score is calculated automatically based on the amount of data
   * that Amazon Macie has analyzed in the bucket and the amount of sensitive data that Macie has
   * found in the bucket.
   */
  sensitivityScore?: number;
  /**
   * Specifies whether the bucket's current sensitivity score was set manually. If this value is
   * true, the score was manually changed to 100. If this value is false, the score was calculated
   * automatically by Amazon Macie.
   */
  sensitivityScoreOverridden?: boolean;
  statistics?: ResourceStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceProfileResponseSchema: Schema<GetResourceProfileResponse> =
  s.object<GetResourceProfileResponse>(
    {
      profileUpdatedAt: s.optional(s.dateTime()),
      sensitivityScore: s.optional(s.int()),
      sensitivityScoreOverridden: s.optional(s.boolean()),
      statistics: s.optional(s.lazy(() => resourceStatisticsSchema)),
    },
    { additionalProperties: s.json() },
  );
