import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3WordsListSchema, type S3WordsList } from "./s3-words-list.js";

export type AllowListCriteria = {
  /**
   * The regular expression (regex) that defines the text pattern to ignore. The expression can
   * contain as many as 512 characters.
   */
  regex?: string;
  s3WordsList?: S3WordsList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowListCriteriaSchema: Schema<AllowListCriteria> = s.object<AllowListCriteria>(
  {
    regex: s.optional(s.string()),
    s3WordsList: s.optional(s.lazy(() => s3WordsListSchema)),
  },
  { additionalProperties: s.json() },
);
