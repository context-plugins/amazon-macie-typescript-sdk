import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type ServerSideEncryption = {
  /**
   * The server-side encryption algorithm that's used when storing data in the bucket or object. If
   * default encryption settings aren't configured for the bucket or the object isn't encrypted
   * using server-side encryption, this value is NONE.
   */
  encryptionType?: EncryptionType;
  /**
   * The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used to
   * encrypt data in the bucket or the object. This value is null if an KMS key isn't used to
   * encrypt the data.
   */
  kmsMasterKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverSideEncryptionSchema: Schema<ServerSideEncryption> = s.object<ServerSideEncryption>(
  {
    encryptionType: s.optional(s.lazy(() => encryptionTypeSchema)),
    kmsMasterKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
