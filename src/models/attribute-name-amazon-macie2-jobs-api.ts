import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property to sort the results by. */
export const AttributeNameAmazonMacie2JobsApi = {
  CreatedAt: "createdAt",
  JobStatus: "jobStatus",
  Name: "name",
  JobType: "jobType",
} as const;
export type AttributeNameAmazonMacie2JobsApi =
  | (typeof AttributeNameAmazonMacie2JobsApi)[keyof typeof AttributeNameAmazonMacie2JobsApi]
  | (string & {});

export const attributeNameAmazonMacie2JobsApiSchema: EnumSchema<AttributeNameAmazonMacie2JobsApi> =
  s.enumOf<AttributeNameAmazonMacie2JobsApi>(AttributeNameAmazonMacie2JobsApi);
