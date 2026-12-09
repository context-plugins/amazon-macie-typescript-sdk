import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bucketMetadataSchema, type BucketMetadata } from "./bucket-metadata.js";

export type DescribeBucketsResponse = {
  /**
   * An array of objects, one for each bucket that matches the filter criteria specified in the
   * request.
   */
  buckets?: BucketMetadata[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBucketsResponseSchema: Schema<DescribeBucketsResponse> =
  s.object<DescribeBucketsResponse>(
    {
      buckets: s.optional(s.array(s.lazy(() => bucketMetadataSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
