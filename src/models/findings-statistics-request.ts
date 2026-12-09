import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingCriteriaSchema, type FindingCriteria } from "./finding-criteria.js";
import {
  findingStatisticsSortCriteriaSchema,
  type FindingStatisticsSortCriteria,
} from "./finding-statistics-sort-criteria.js";
import { groupBySchema, type GroupBy } from "./group-by.js";

export type FindingsStatisticsRequest = {
  findingCriteria?: FindingCriteria;
  /**
   * The finding property to use to group the query results. Valid values are:
   * classificationDetails.jobId - The unique identifier for the classification job that produced
   * the finding. resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding
   * applies to. severity.description - The severity level of the finding, such as High or Medium.
   * type - The type of finding, such as Policy:IAMUser/S3BucketPublic and
   * SensitiveData:S3Object/Personal.
   */
  groupBy: GroupBy;
  /** The maximum number of items to include in each page of the response. */
  size?: number;
  sortCriteria?: FindingStatisticsSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsStatisticsRequestSchema: Schema<FindingsStatisticsRequest> =
  s.object<FindingsStatisticsRequest>(
    {
      findingCriteria: s.optional(s.lazy(() => findingCriteriaSchema)),
      groupBy: groupBySchema,
      size: s.optional(s.int()),
      sortCriteria: s.optional(s.lazy(() => findingStatisticsSortCriteriaSchema)),
    },
    { additionalProperties: s.json() },
  );
