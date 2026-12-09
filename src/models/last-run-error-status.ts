import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonMacie2JobsApiSchema,
  type CodeAmazonMacie2JobsApi,
} from "./code-amazon-macie2-jobs-api.js";

export type LastRunErrorStatus = {
  /**
   * Specifies whether any account- or bucket-level access errors occurred when the job ran. For a
   * recurring job, this value indicates the error status of the job's most recent run. Possible
   * values are: ERROR - One or more errors occurred. Amazon Macie didn't process all the data
   * specified for the job. NONE - No errors occurred. Macie processed all the data specified for
   * the job.
   */
  code?: CodeAmazonMacie2JobsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lastRunErrorStatusSchema: Schema<LastRunErrorStatus> = s.object<LastRunErrorStatus>(
  {
    code: s.optional(s.lazy(() => codeAmazonMacie2JobsApiSchema)),
  },
  { additionalProperties: s.json() },
);
