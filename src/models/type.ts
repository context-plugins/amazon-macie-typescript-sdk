import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The server-side encryption algorithm that's used by default to encrypt objects that are added to
 * the bucket. Possible values are: AES256 - New objects use SSE-S3 encryption. They're encrypted
 * with an Amazon S3 managed key. aws:kms - New objects use SSE-KMS encryption. They're encrypted
 * with an KMS key (kmsMasterKeyId), either an Amazon Web Services managed key or a customer managed
 * key. aws:kms:dsse - New objects use DSSE-KMS encryption. They're encrypted with an KMS key
 * (kmsMasterKeyId), either an Amazon Web Services managed key or a customer managed key. NONE - The
 * bucket's default encryptio
 */
export const Type = {
  None: "NONE",
  Aes256: "AES256",
  AwsKms: "aws:kms",
  AwsKmsDsse: "aws:kms:dsse",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
