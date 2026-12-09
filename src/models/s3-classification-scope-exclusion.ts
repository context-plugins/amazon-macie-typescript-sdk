import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ClassificationScopeExclusion = {
  /**
   * An array of strings, one for each S3 bucket that is excluded. Each string is the full name of
   * an excluded bucket.
   */
  bucketNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ClassificationScopeExclusionSchema: Schema<S3ClassificationScopeExclusion> =
  s.object<S3ClassificationScopeExclusion>(
    {
      bucketNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
