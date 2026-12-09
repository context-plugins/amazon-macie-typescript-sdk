import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordModel = {
  /**
   * The path, as a JSONPath expression, to the sensitive data. For an Avro object container or
   * Parquet file, this is the path to the field in the record (recordIndex) that contains the data.
   * For a JSON or JSON Lines file, this is the path to the field or array that contains the data.
   * If the data is a value in an array, the path also indicates which value contains the data. If
   * Amazon Macie detects sensitive data in the name of any element in the path, Macie omits this
   * field. If the name of an element exceeds 240 characters, Macie truncates the name by removing
   * characters from the beginning of the n
   */
  jsonPath?: string;
  /**
   * For an Avro object container or Parquet file, the record index, starting from 0, for the record
   * that contains the sensitive data. For a JSON Lines file, the line index, starting from 0, for
   * the line that contains the sensitive data. This value is always 0 for JSON files.
   */
  recordIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordModelSchema: Schema<RecordModel> = s.object<RecordModel>(
  {
    jsonPath: s.optional(s.string()),
    recordIndex: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
