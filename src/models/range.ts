import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Range = {
  /** The number of lines from the beginning of the file to the end of the sensitive data. */
  end?: number;
  /** The number of lines from the beginning of the file to the beginning of the sensitive data. */
  start?: number;
  /**
   * The number of characters, with spaces and starting from 1, from the beginning of the first line
   * that contains the sensitive data (start) to the beginning of the sensitive data.
   */
  startColumn?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangeSchema: Schema<Range> = s.object<Range>(
  {
    end: s.optional(s.int()),
    start: s.optional(s.int()),
    startColumn: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
