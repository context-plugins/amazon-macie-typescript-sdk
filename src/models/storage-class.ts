import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The storage class of the object. */
export const StorageClass = {
  Standard: "STANDARD",
  ReducedRedundancy: "REDUCED_REDUNDANCY",
  StandardIa: "STANDARD_IA",
  IntelligentTiering: "INTELLIGENT_TIERING",
  DeepArchive: "DEEP_ARCHIVE",
  OnezoneIa: "ONEZONE_IA",
  Glacier: "GLACIER",
  GlacierIr: "GLACIER_IR",
  Outposts: "OUTPOSTS",
} as const;
export type StorageClass = (typeof StorageClass)[keyof typeof StorageClass] | (string & {});

export const storageClassSchema: EnumSchema<StorageClass> = s.enumOf<StorageClass>(StorageClass);
