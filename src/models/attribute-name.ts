import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property to sort the results by. */
export const AttributeName = {
  AccountId: "ACCOUNT_ID",
  ResourceName: "RESOURCE_NAME",
  S3ClassifiableObjectCount: "S3_CLASSIFIABLE_OBJECT_COUNT",
  S3ClassifiableSizeInBytes: "S3_CLASSIFIABLE_SIZE_IN_BYTES",
} as const;
export type AttributeName = (typeof AttributeName)[keyof typeof AttributeName] | (string & {});

export const attributeNameSchema: EnumSchema<AttributeName> = s.enumOf<AttributeName>(AttributeName);
