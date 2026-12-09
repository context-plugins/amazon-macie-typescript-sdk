import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityLevelSchema, type SeverityLevel } from "./severity-level.js";

export type GetCustomDataIdentifierResponse = {
  /** The Amazon Resource Name (ARN) of the custom data identifier. */
  arn?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was
   * created.
   */
  createdAt?: Date;
  /**
   * Specifies whether the custom data identifier was deleted. If you delete a custom data
   * identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the
   * identifier.
   */
  deleted?: boolean;
  /** The custom description of the custom data identifier. */
  description?: string;
  /** The unique identifier for the custom data identifier. */
  id?: string;
  /**
   * An array that lists specific character sequences (ignore words) to exclude from the results. If
   * the text matched by the regular expression contains any string in this array, Amazon Macie
   * ignores it. Ignore words are case sensitive.
   */
  ignoreWords?: string[];
  /**
   * An array that lists specific character sequences (keywords), one of which must precede and be
   * within proximity (maximumMatchDistance) of the regular expression to match. Keywords aren't
   * case sensitive.
   */
  keywords?: string[];
  /**
   * The maximum number of characters that can exist between the end of at least one complete
   * character sequence specified by the keywords array and the end of the text that matches the
   * regex pattern. If a complete keyword precedes all the text that matches the pattern and the
   * keyword is within the specified distance, Amazon Macie includes the result. Otherwise, Macie
   * excludes the result.
   */
  maximumMatchDistance?: number;
  /** The custom name of the custom data identifier. */
  name?: string;
  /** The regular expression (regex) that defines the pattern to match. */
  regex?: string;
  /**
   * Specifies the severity that's assigned to findings that the custom data identifier produces,
   * based on the number of occurrences of text that match the custom data identifier's detection
   * criteria. By default, Amazon Macie creates findings for S3 objects that contain at least one
   * occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity
   * to those findings.
   */
  severityLevels?: SeverityLevel[];
  /**
   * A map of key-value pairs that identifies the tags (keys and values) that are associated with
   * the custom data identifier.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomDataIdentifierResponseSchema: Schema<GetCustomDataIdentifierResponse> =
  s.object<GetCustomDataIdentifierResponse>(
    {
      arn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      deleted: s.optional(s.boolean()),
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      ignoreWords: s.optional(s.array(s.string())),
      keywords: s.optional(s.array(s.string())),
      maximumMatchDistance: s.optional(s.int()),
      name: s.optional(s.string()),
      regex: s.optional(s.string()),
      severityLevels: s.optional(s.array(s.lazy(() => severityLevelSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
