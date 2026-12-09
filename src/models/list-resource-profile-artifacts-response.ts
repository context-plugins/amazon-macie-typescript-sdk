import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceProfileArtifactSchema, type ResourceProfileArtifact } from "./resource-profile-artifact.js";

export type ListResourceProfileArtifactsResponse = {
  /**
   * An array of objects, one for each of 1-100 S3 objects that Amazon Macie selected for analysis.
   * If Macie has analyzed more than 100 objects in the bucket, Macie populates the array based on
   * the value for the ResourceProfileArtifact.sensitive field for an object: true (sensitive),
   * followed by false (not sensitive). Macie then populates any remaining items in the array with
   * information about objects where the value for the
   * ResourceProfileArtifact.classificationResultStatus field is SKIPPED.
   */
  artifacts?: ResourceProfileArtifact[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceProfileArtifactsResponseSchema: Schema<ListResourceProfileArtifactsResponse> =
  s.object<ListResourceProfileArtifactsResponse>(
    {
      artifacts: s.optional(s.array(s.lazy(() => resourceProfileArtifactSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
