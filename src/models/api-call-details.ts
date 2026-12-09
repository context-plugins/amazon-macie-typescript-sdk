import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiCallDetails = {
  /** The name of the operation that was invoked most recently and produced the finding. */
  api?: string;
  /**
   * The URL of the Amazon Web Services service that provides the operation, for example:
   * s3.amazonaws.com.
   */
  apiServiceName?: string;
  /**
   * The first date and time, in UTC and extended ISO 8601 format, when any operation was invoked
   * and produced the finding.
   */
  firstSeen?: Date;
  /**
   * The most recent date and time, in UTC and extended ISO 8601 format, when the specified
   * operation (api) was invoked and produced the finding.
   */
  lastSeen?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiCallDetailsSchema: Schema<ApiCallDetails> = s.object<ApiCallDetails>(
  {
    api: s.optional(s.string()),
    apiServiceName: s.optional(s.string()),
    firstSeen: s.optional(s.dateTime()),
    lastSeen: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
