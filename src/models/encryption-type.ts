import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The server-side encryption algorithm that's used when storing data in the bucket or object. If
 * default encryption settings aren't configured for the bucket or the object isn't encrypted using
 * server-side encryption, this value is NONE.
 */
export const EncryptionType = {
  None: "NONE",
  Aes256: "AES256",
  AwsKms: "aws:kms",
  Unknown: "UNKNOWN",
  AwsKmsDsse: "aws:kms:dsse",
} as const;
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType] | (string & {});

export const encryptionTypeSchema: EnumSchema<EncryptionType> = s.enumOf<EncryptionType>(EncryptionType);
