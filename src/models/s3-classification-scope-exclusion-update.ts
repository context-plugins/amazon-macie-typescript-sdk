import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type S3ClassificationScopeExclusionUpdate = {
  /**
   * Depending on the value specified for the update operation (ClassificationScopeUpdateOperation),
   * an array of strings that: lists the names of buckets to add or remove from the list, or
   * specifies a new set of bucket names that overwrites all existing names in the list. Each string
   * must be the full name of an existing S3 bucket. Values are case sensitive.
   */
  bucketNames: string[];
  /**
   * Specifies how to apply the changes to the exclusion list. Valid values are: ADD - Append the
   * specified bucket names to the current list. REMOVE - Remove the specified bucket names from the
   * current list. REPLACE - Overwrite the current list with the specified list of bucket names. If
   * you specify this value, Amazon Macie removes all existing names from the list and adds all the
   * specified names to the list.
   */
  operation: Operation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ClassificationScopeExclusionUpdateSchema: Schema<S3ClassificationScopeExclusionUpdate> =
  s.object<S3ClassificationScopeExclusionUpdate>(
    {
      bucketNames: s.array(s.string()),
      operation: operationSchema,
    },
    { additionalProperties: s.json() },
  );
