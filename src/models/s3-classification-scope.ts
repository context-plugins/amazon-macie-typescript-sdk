import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3ClassificationScopeExclusionSchema,
  type S3ClassificationScopeExclusion,
} from "./s3-classification-scope-exclusion.js";

export type S3ClassificationScope = {
  excludes: S3ClassificationScopeExclusion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ClassificationScopeSchema: Schema<S3ClassificationScope> = s.object<S3ClassificationScope>(
  {
    excludes: s3ClassificationScopeExclusionSchema,
  },
  { additionalProperties: s.json() },
);
