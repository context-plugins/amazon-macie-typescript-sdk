import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The access method that's used to retrieve sensitive data from affected S3 objects. Valid values
 * are: ASSUME_ROLE, assume an IAM role that is in the affected Amazon Web Services account and
 * delegates access to Amazon Macie (roleName); and, CALLER_CREDENTIALS, use the credentials of the
 * IAM user who requests the sensitive data.
 */
export const RetrievalMode = {
  CallerCredentials: "CALLER_CREDENTIALS",
  AssumeRole: "ASSUME_ROLE",
} as const;
export type RetrievalMode = (typeof RetrievalMode)[keyof typeof RetrievalMode] | (string & {});

export const retrievalModeSchema: EnumSchema<RetrievalMode> = s.enumOf<RetrievalMode>(RetrievalMode);
