import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ObjectLevelStatistics = {
  /**
   * The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because
   * the objects don't have a file name extension for a supported file or storage format.
   */
  fileType?: number;
  /**
   * The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because
   * the objects use an unsupported storage class.
   */
  storageClass?: number;
  /**
   * The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because
   * the objects use an unsupported storage class or don't have a file name extension for a
   * supported file or storage format.
   */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectLevelStatisticsSchema: Schema<ObjectLevelStatistics> = s.object<ObjectLevelStatistics>(
  {
    fileType: s.optional(s.int()),
    storageClass: s.optional(s.int()),
    total: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
