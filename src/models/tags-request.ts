import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsRequest = {
  /**
   * A map of key-value pairs that specifies the tags to associate with the resource. A resource can
   * have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The
   * maximum length of a tag key is 128 characters. The maximum length of a tag value is 256
   * characters.
   */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestSchema: Schema<TagsRequest> = s.object<TagsRequest>(
  {
    tags: s.record(s.string(), s.string()),
  },
  { additionalProperties: s.json() },
);
