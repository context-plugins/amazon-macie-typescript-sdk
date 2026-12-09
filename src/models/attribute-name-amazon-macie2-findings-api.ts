import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The grouping to sort the results by. Valid values are: count, sort the results by the number of
 * findings in each group of results; and, groupKey, sort the results by the name of each group of
 * results.
 */
export const AttributeNameAmazonMacie2FindingsApi = {
  GroupKey: "groupKey",
  Count: "count",
} as const;
export type AttributeNameAmazonMacie2FindingsApi =
  | (typeof AttributeNameAmazonMacie2FindingsApi)[keyof typeof AttributeNameAmazonMacie2FindingsApi]
  | (string & {});

export const attributeNameAmazonMacie2FindingsApiSchema: EnumSchema<AttributeNameAmazonMacie2FindingsApi> =
  s.enumOf<AttributeNameAmazonMacie2FindingsApi>(AttributeNameAmazonMacie2FindingsApi);
