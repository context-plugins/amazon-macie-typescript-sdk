import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether any account- or bucket-level access errors occurred when the job ran. For a
 * recurring job, this value indicates the error status of the job's most recent run. Possible
 * values are: ERROR - One or more errors occurred. Amazon Macie didn't process all the data
 * specified for the job. NONE - No errors occurred. Macie processed all the data specified for the
 * job.
 */
export const CodeAmazonMacie2JobsApi = {
  None: "NONE",
  Error: "ERROR",
} as const;
export type CodeAmazonMacie2JobsApi =
  | (typeof CodeAmazonMacie2JobsApi)[keyof typeof CodeAmazonMacie2JobsApi]
  | (string & {});

export const codeAmazonMacie2JobsApiSchema: EnumSchema<CodeAmazonMacie2JobsApi> =
  s.enumOf<CodeAmazonMacie2JobsApi>(CodeAmazonMacie2JobsApi);
