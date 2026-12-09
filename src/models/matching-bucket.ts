import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedDiscoveryMonitoringStatusSchema,
  type AutomatedDiscoveryMonitoringStatus,
} from "./automated-discovery-monitoring-status.js";
import {
  errorCodeAmazonMacie2DataSourcesApiSchema,
  type ErrorCodeAmazonMacie2DataSourcesApi,
} from "./error-code-amazon-macie2-data-sources-api.js";
import { jobDetailsSchema, type JobDetails } from "./job-details.js";
import {
  objectCountByEncryptionTypeSchema,
  type ObjectCountByEncryptionType,
} from "./object-count-by-encryption-type.js";
import { objectLevelStatisticsSchema, type ObjectLevelStatistics } from "./object-level-statistics.js";

export type MatchingBucket = {
  /** The unique identifier for the Amazon Web Services account that owns the bucket. */
  accountId?: string;
  /**
   * Specifies whether automated sensitive data discovery is currently configured to analyze objects
   * in the bucket. Possible values are: MONITORED, the bucket is included in analyses; and,
   * NOT_MONITORED, the bucket is excluded from analyses. If automated sensitive data discovery is
   * disabled for your account, this value is NOT_MONITORED.
   */
  automatedDiscoveryMonitoringStatus?: AutomatedDiscoveryMonitoringStatus;
  /** The name of the bucket. */
  bucketName?: string;
  /**
   * The total number of objects that Amazon Macie can analyze in the bucket. These objects use a
   * supported storage class and have a file name extension for a supported file or storage format.
   */
  classifiableObjectCount?: number;
  /**
   * The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket.
   * These objects use a supported storage class and have a file name extension for a supported file
   * or storage format. If versioning is enabled for the bucket, Macie calculates this value based
   * on the size of the latest version of each applicable object in the bucket. This value doesn't
   * reflect the storage size of all versions of each applicable object in the bucket.
   */
  classifiableSizeInBytes?: number;
  /**
   * The code for an error or issue that prevented Amazon Macie from retrieving and processing
   * information about the bucket and the bucket's objects. Possible values are: ACCESS_DENIED -
   * Macie doesn't have permission to retrieve the information. For example, the bucket has a
   * restrictive bucket policy and Amazon S3 denied the request. BUCKET_COUNT_EXCEEDS_QUOTA -
   * Retrieving and processing the information would exceed the quota for the number of buckets that
   * Macie monitors for an account (10,000). If this value is null, Macie was able to retrieve and
   * process the information.
   */
  errorCode?: ErrorCodeAmazonMacie2DataSourcesApi;
  /**
   * A brief description of the error or issue (errorCode) that prevented Amazon Macie from
   * retrieving and processing information about the bucket and the bucket's objects. This value is
   * null if Macie was able to retrieve and process the information.
   */
  errorMessage?: string;
  jobDetails?: JobDetails;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently
   * analyzed objects in the bucket while performing automated sensitive data discovery. This value
   * is null if this analysis hasn't occurred.
   */
  lastAutomatedDiscoveryTime?: Date;
  /** The total number of objects in the bucket. */
  objectCount?: number;
  objectCountByEncryptionType?: ObjectCountByEncryptionType;
  /**
   * The sensitivity score for the bucket, ranging from -1 (classification error) to 100
   * (sensitive).If automated sensitive data discovery has never been enabled for your account or
   * it's been disabled for your organization or standalone account for more than 30 days, possible
   * values are: 1, the bucket is empty; or, 50, the bucket stores objects but it's been excluded
   * from recent analyses.
   */
  sensitivityScore?: number;
  /**
   * The total storage size, in bytes, of the bucket. If versioning is enabled for the bucket,
   * Amazon Macie calculates this value based on the size of the latest version of each object in
   * the bucket. This value doesn't reflect the storage size of all versions of each object in the
   * bucket.
   */
  sizeInBytes?: number;
  /**
   * The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files
   * in the bucket. If versioning is enabled for the bucket, Amazon Macie calculates this value
   * based on the size of the latest version of each applicable object in the bucket. This value
   * doesn't reflect the storage size of all versions of each applicable object in the bucket.
   */
  sizeInBytesCompressed?: number;
  unclassifiableObjectCount?: ObjectLevelStatistics;
  unclassifiableObjectSizeInBytes?: ObjectLevelStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchingBucketSchema: Schema<MatchingBucket> = s.object<MatchingBucket>(
  {
    accountId: s.optional(s.string()),
    automatedDiscoveryMonitoringStatus: s.optional(s.lazy(() => automatedDiscoveryMonitoringStatusSchema)),
    bucketName: s.optional(s.string()),
    classifiableObjectCount: s.optional(s.int()),
    classifiableSizeInBytes: s.optional(s.int()),
    errorCode: s.optional(s.lazy(() => errorCodeAmazonMacie2DataSourcesApiSchema)),
    errorMessage: s.optional(s.string()),
    jobDetails: s.optional(s.lazy(() => jobDetailsSchema)),
    lastAutomatedDiscoveryTime: s.optional(s.dateTime()),
    objectCount: s.optional(s.int()),
    objectCountByEncryptionType: s.optional(s.lazy(() => objectCountByEncryptionTypeSchema)),
    sensitivityScore: s.optional(s.int()),
    sizeInBytes: s.optional(s.int()),
    sizeInBytesCompressed: s.optional(s.int()),
    unclassifiableObjectCount: s.optional(s.lazy(() => objectLevelStatisticsSchema)),
    unclassifiableObjectSizeInBytes: s.optional(s.lazy(() => objectLevelStatisticsSchema)),
  },
  { additionalProperties: s.json() },
);
