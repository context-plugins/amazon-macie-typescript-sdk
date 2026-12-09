import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The object property to use in the condition. */
export const KeySimpleScopeTerm = {
  ObjectExtension: "OBJECT_EXTENSION",
  ObjectLastModifiedDate: "OBJECT_LAST_MODIFIED_DATE",
  ObjectSize: "OBJECT_SIZE",
  ObjectKey: "OBJECT_KEY",
} as const;
export type KeySimpleScopeTerm = (typeof KeySimpleScopeTerm)[keyof typeof KeySimpleScopeTerm] | (string & {});

export const keySimpleScopeTermSchema: EnumSchema<KeySimpleScopeTerm> =
  s.enumOf<KeySimpleScopeTerm>(KeySimpleScopeTerm);
