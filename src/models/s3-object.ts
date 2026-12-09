import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { serverSideEncryptionSchema, type ServerSideEncryption } from "./server-side-encryption.js";
import { storageClassSchema, type StorageClass } from "./storage-class.js";

export type S3Object = {
  /** The Amazon Resource Name (ARN) of the bucket that contains the object. */
  bucketArn?: string;
  /**
   * The entity tag (ETag) that identifies the affected version of the object. If the object was
   * overwritten or changed after Amazon Macie produced the finding, this value might be different
   * from the current ETag for the object.
   */
  eTag?: string;
  /**
   * The file name extension of the object. If the object doesn't have a file name extension, this
   * value is "".
   */
  extension?: string;
  /** The full name (key) of the object, including the object's prefix if applicable. */
  key?: string;
  /** The date and time, in UTC and extended ISO 8601 format, when the object was last modified. */
  lastModified?: Date;
  /**
   * The full path to the affected object, including the name of the affected bucket and the
   * object's name (key).
   */
  path?: string;
  /**
   * Specifies whether the object is publicly accessible due to the combination of permissions
   * settings that apply to the object.
   */
  publicAccess?: boolean;
  serverSideEncryption?: ServerSideEncryption;
  /** The total storage size, in bytes, of the object. */
  size?: number;
  /** The storage class of the object. */
  storageClass?: StorageClass;
  /** The tags that are associated with the object. */
  tags?: KeyValuePair[];
  /** The identifier for the affected version of the object. */
  versionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ObjectSchema: Schema<S3Object> = s.object<S3Object>(
  {
    bucketArn: s.optional(s.string()),
    eTag: s.optional(s.string()),
    extension: s.optional(s.string()),
    key: s.optional(s.string()),
    lastModified: s.optional(s.dateTime()),
    path: s.optional(s.string()),
    publicAccess: s.optional(s.boolean()),
    serverSideEncryption: s.optional(s.lazy(() => serverSideEncryptionSchema)),
    size: s.optional(s.int()),
    storageClass: s.optional(s.lazy(() => storageClassSchema)),
    tags: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
    versionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
