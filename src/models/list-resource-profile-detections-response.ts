import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detectionSchema, type Detection } from "./detection.js";

export type ListResourceProfileDetectionsResponse = {
  /**
   * An array of objects, one for each type of sensitive data that Amazon Macie found in the bucket.
   * Each object reports the number of occurrences of the specified type and provides information
   * about the custom data identifier or managed data identifier that detected the data.
   */
  detections?: Detection[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceProfileDetectionsResponseSchema: Schema<ListResourceProfileDetectionsResponse> =
  s.object<ListResourceProfileDetectionsResponse>(
    {
      detections: s.optional(s.array(s.lazy(() => detectionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
