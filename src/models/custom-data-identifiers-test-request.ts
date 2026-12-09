import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDataIdentifiersTestRequest = {
  /**
   * An array that lists specific character sequences (ignore words) to exclude from the results. If
   * the text matched by the regular expression contains any string in this array, Amazon Macie
   * ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90
   * UTF-8 characters. Ignore words are case sensitive.
   */
  ignoreWords?: string[];
  /**
   * An array that lists specific character sequences (keywords), one of which must precede and be
   * within proximity (maximumMatchDistance) of the regular expression to match. The array can
   * contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't
   * case sensitive.
   */
  keywords?: string[];
  /**
   * The maximum number of characters that can exist between the end of at least one complete
   * character sequence specified by the keywords array and the end of the text that matches the
   * regex pattern. If a complete keyword precedes all the text that matches the pattern and the
   * keyword is within the specified distance, Amazon Macie includes the result. The distance can be
   * 1-300 characters. The default value is 50.
   */
  maximumMatchDistance?: number;
  /**
   * The regular expression (regex) that defines the pattern to match. The expression can contain as
   * many as 512 characters.
   */
  regex: string;
  /**
   * The sample text to inspect by using the custom data identifier. The text can contain as many as
   * 1,000 characters.
   */
  sampleText: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataIdentifiersTestRequestSchema: Schema<CustomDataIdentifiersTestRequest> =
  s.object<CustomDataIdentifiersTestRequest>(
    {
      ignoreWords: s.optional(s.array(s.string())),
      keywords: s.optional(s.array(s.string())),
      maximumMatchDistance: s.optional(s.int()),
      regex: s.string(),
      sampleText: s.string(),
    },
    { additionalProperties: s.json() },
  );
