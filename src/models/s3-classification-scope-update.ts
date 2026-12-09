import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3ClassificationScopeExclusionUpdateSchema,
  type S3ClassificationScopeExclusionUpdate,
} from "./s3-classification-scope-exclusion-update.js";

export type S3ClassificationScopeUpdate = {
  excludes: S3ClassificationScopeExclusionUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ClassificationScopeUpdateSchema: Schema<S3ClassificationScopeUpdate> =
  s.object<S3ClassificationScopeUpdate>(
    {
      excludes: s3ClassificationScopeExclusionUpdateSchema,
    },
    { additionalProperties: s.json() },
  );
