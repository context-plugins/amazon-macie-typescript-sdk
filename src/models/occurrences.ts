import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cellSchema, type Cell } from "./cell.js";
import { pageSchema, type Page } from "./page.js";
import { rangeSchema, type Range } from "./range.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type Occurrences = {
  /**
   * An array of objects, one for each occurrence of sensitive data in a Microsoft Excel workbook,
   * CSV file, or TSV file. This value is null for all other types of files. Each Cell object
   * specifies a cell or field that contains the sensitive data.
   */
  cells?: Cell[];
  /**
   * An array of objects, one for each occurrence of sensitive data in an email message or a
   * non-binary text file such as an HTML, TXT, or XML file. Each Range object specifies a line or
   * inclusive range of lines that contains the sensitive data, and the position of the data on the
   * specified line or lines. This value is often null for file types that are supported by Cell,
   * Page, or Record objects. Exceptions are the location of sensitive data in: unstructured
   * sections of an otherwise structured file, such as a comment in a file; a malformed file that
   * Amazon Macie analyzes as plain text; and, a CSV o
   */
  lineRanges?: Range[];
  /** Reserved for future use. */
  offsetRanges?: Range[];
  /**
   * An array of objects, one for each occurrence of sensitive data in an Adobe Portable Document
   * Format file. This value is null for all other types of files. Each Page object specifies a page
   * that contains the sensitive data.
   */
  pages?: Page[];
  /**
   * An array of objects, one for each occurrence of sensitive data in an Apache Avro object
   * container, Apache Parquet file, JSON file, or JSON Lines file. This value is null for all other
   * types of files. For an Avro object container or Parquet file, each Record object specifies a
   * record index and the path to a field in a record that contains the sensitive data. For a JSON
   * or JSON Lines file, each Record object specifies the path to a field or array that contains the
   * sensitive data. For a JSON Lines file, it also specifies the index of the line that contains
   * the data.
   */
  records?: RecordModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const occurrencesSchema: Schema<Occurrences> = s.object<Occurrences>(
  {
    cells: s.optional(s.array(s.lazy(() => cellSchema))),
    lineRanges: s.optional(s.array(s.lazy(() => rangeSchema))),
    offsetRanges: s.optional(s.array(s.lazy(() => rangeSchema))),
    pages: s.optional(s.array(s.lazy(() => pageSchema))),
    records: s.optional(s.array(s.lazy(() => recordModelSchema))),
  },
  { additionalProperties: s.json() },
);
