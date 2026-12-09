import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to apply the changes to the exclusion list. Valid values are: ADD - Append the
 * specified bucket names to the current list. REMOVE - Remove the specified bucket names from the
 * current list. REPLACE - Overwrite the current list with the specified list of bucket names. If
 * you specify this value, Amazon Macie removes all existing names from the list and adds all the
 * specified names to the list.
 */
export const Operation = {
  Add: "ADD",
  Replace: "REPLACE",
  Remove: "REMOVE",
} as const;
export type Operation = (typeof Operation)[keyof typeof Operation] | (string & {});

export const operationSchema: EnumSchema<Operation> = s.enumOf<Operation>(Operation);
