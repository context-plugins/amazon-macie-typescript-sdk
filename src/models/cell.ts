import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cell = {
  /**
   * The location of the cell, as an absolute cell reference, that contains the sensitive data, for
   * example Sheet2!C5 for cell C5 on Sheet2 in a Microsoft Excel workbook. This value is null for
   * CSV and TSV files.
   */
  cellReference?: string;
  /**
   * The column number of the column that contains the sensitive data. For a Microsoft Excel
   * workbook, this value correlates to the alphabetical character(s) for a column identifier, for
   * example: 1 for column A, 2 for column B, and so on.
   */
  column?: number;
  /** The name of the column that contains the sensitive data, if available. */
  columnName?: string;
  /** The row number of the row that contains the sensitive data. */
  row?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cellSchema: Schema<Cell> = s.object<Cell>(
  {
    cellReference: s.optional(s.string()),
    column: s.optional(s.int()),
    columnName: s.optional(s.string()),
    row: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
