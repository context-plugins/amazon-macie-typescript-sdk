import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceProfileArtifact = {
  /** The Amazon Resource Name (ARN) of the object. */
  arn: string;
  /**
   * The status of the analysis. Possible values are: COMPLETE - Amazon Macie successfully completed
   * its analysis of the object. PARTIAL - Macie analyzed only a subset of data in the object. For
   * example, the object is an archive file that contains files in an unsupported format. SKIPPED -
   * Macie wasn't able to analyze the object. For example, the object is a malformed file.
   */
  classificationResultStatus: string;
  /** Specifies whether Amazon Macie found sensitive data in the object. */
  sensitive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceProfileArtifactSchema: Schema<ResourceProfileArtifact> =
  s.object<ResourceProfileArtifact>(
    {
      arn: s.string(),
      classificationResultStatus: s.string(),
      sensitive: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
