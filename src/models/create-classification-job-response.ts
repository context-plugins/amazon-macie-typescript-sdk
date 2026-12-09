import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateClassificationJobResponse = {
  /** The Amazon Resource Name (ARN) of the job. */
  jobArn?: string;
  /** The unique identifier for the job. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createClassificationJobResponseSchema: Schema<CreateClassificationJobResponse> =
  s.object<CreateClassificationJobResponse>(
    {
      jobArn: s.optional(s.string()),
      jobId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
