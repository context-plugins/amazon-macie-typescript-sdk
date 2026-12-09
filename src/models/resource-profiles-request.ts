import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceProfilesRequest = {
  /**
   * The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and
   * apply the Sensitive label to the bucket; and, null (empty), assign a score that Amazon Macie
   * calculates automatically after you submit the request.
   */
  sensitivityScoreOverride?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceProfilesRequestSchema: Schema<ResourceProfilesRequest> =
  s.object<ResourceProfilesRequest>(
    {
      sensitivityScoreOverride: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
