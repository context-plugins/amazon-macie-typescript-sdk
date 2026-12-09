import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ClassificationScopeSchema, type S3ClassificationScope } from "./s3-classification-scope.js";

export type GetClassificationScopeResponse = {
  /** The unique identifier for the classification scope. */
  id?: string;
  /** The name of the classification scope: automated-sensitive-data-discovery. */
  name?: string;
  s3?: S3ClassificationScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClassificationScopeResponseSchema: Schema<GetClassificationScopeResponse> =
  s.object<GetClassificationScopeResponse>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      s3: s.optional(s.lazy(() => s3ClassificationScopeSchema)),
    },
    { additionalProperties: s.json() },
  );
