import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether occurrences of sensitive data can be retrieved for the finding. Possible values
 * are: AVAILABLE, the sensitive data can be retrieved; and, UNAVAILABLE, the sensitive data can't
 * be retrieved. If this value is UNAVAILABLE, the reasons array indicates why the data can't be
 * retrieved.
 */
export const CodeAmazonMacie2FindingsApi = {
  Available: "AVAILABLE",
  Unavailable: "UNAVAILABLE",
} as const;
export type CodeAmazonMacie2FindingsApi =
  | (typeof CodeAmazonMacie2FindingsApi)[keyof typeof CodeAmazonMacie2FindingsApi]
  | (string & {});

export const codeAmazonMacie2FindingsApiSchema: EnumSchema<CodeAmazonMacie2FindingsApi> =
  s.enumOf<CodeAmazonMacie2FindingsApi>(CodeAmazonMacie2FindingsApi);
