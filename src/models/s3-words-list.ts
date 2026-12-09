import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3WordsList = {
  /** The full name of the S3 bucket that contains the object. */
  bucketName: string;
  /** The full name (key) of the object. */
  objectKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3WordsListSchema: Schema<S3WordsList> = s.object<S3WordsList>(
  {
    bucketName: s.string(),
    objectKey: s.string(),
  },
  { additionalProperties: s.json() },
);
