import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3ClassificationScopeUpdateSchema,
  type S3ClassificationScopeUpdate,
} from "./s3-classification-scope-update.js";

export type ClassificationScopesRequest = {
  s3?: S3ClassificationScopeUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classificationScopesRequestSchema: Schema<ClassificationScopesRequest> =
  s.object<ClassificationScopesRequest>(
    {
      s3: s.optional(s.lazy(() => s3ClassificationScopeUpdateSchema)),
    },
    { additionalProperties: s.json() },
  );
