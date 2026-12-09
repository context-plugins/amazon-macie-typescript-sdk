import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The finding property to use to group the query results. Valid values are:
 * classificationDetails.jobId - The unique identifier for the classification job that produced the
 * finding. resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.
 * severity.description - The severity level of the finding, such as High or Medium. type - The type
 * of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.
 */
export const GroupBy = {
  ResourcesAffectedS3BucketName: "resourcesAffected.s3Bucket.name",
  Type: "type",
  ClassificationDetailsJobId: "classificationDetails.jobId",
  SeverityDescription: "severity.description",
} as const;
export type GroupBy = (typeof GroupBy)[keyof typeof GroupBy] | (string & {});

export const groupBySchema: EnumSchema<GroupBy> = s.enumOf<GroupBy>(GroupBy);
