import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderBySchema, type OrderBy } from "./order-by.js";

export type BucketSortCriteria = {
  /**
   * The name of the bucket property to sort the results by. This value can be one of the following
   * properties that Amazon Macie defines as bucket metadata: accountId, bucketName,
   * classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or
   * sizeInBytes.
   */
  attributeName?: string;
  /**
   * The sort order to apply to the results, based on the value specified by the attributeName
   * property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the
   * results in descending order.
   */
  orderBy?: OrderBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketSortCriteriaSchema: Schema<BucketSortCriteria> = s.object<BucketSortCriteria>(
  {
    attributeName: s.optional(s.string()),
    orderBy: s.optional(s.lazy(() => orderBySchema)),
  },
  { additionalProperties: s.json() },
);
