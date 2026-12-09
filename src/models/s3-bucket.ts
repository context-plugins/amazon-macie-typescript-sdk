import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowsUnencryptedObjectUploadsSchema,
  type AllowsUnencryptedObjectUploads,
} from "./allows-unencrypted-object-uploads.js";
import { bucketPublicAccessSchema, type BucketPublicAccess } from "./bucket-public-access.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { s3BucketOwnerSchema, type S3BucketOwner } from "./s3-bucket-owner.js";
import { serverSideEncryptionSchema, type ServerSideEncryption } from "./server-side-encryption.js";

export type S3Bucket = {
  /**
   * Specifies whether the bucket policy for the bucket requires server-side encryption of objects
   * when objects are added to the bucket. Possible values are: FALSE - The bucket policy requires
   * server-side encryption of new objects. PutObject requests must include a valid server-side
   * encryption header. TRUE - The bucket doesn't have a bucket policy or it has a bucket policy
   * that doesn't require server-side encryption of new objects. If a bucket policy exists, it
   * doesn't require PutObject requests to include a valid server-side encryption header. UNKNOWN -
   * Amazon Macie can't determine whether the buc
   */
  allowsUnencryptedObjectUploads?: AllowsUnencryptedObjectUploads;
  /** The Amazon Resource Name (ARN) of the bucket. */
  arn?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value
   * can also indicate when changes such as edits to the bucket's policy were most recently made to
   * the bucket, relative to when the finding was created or last updated.
   */
  createdAt?: Date;
  defaultServerSideEncryption?: ServerSideEncryption;
  /** The name of the bucket. */
  name?: string;
  owner?: S3BucketOwner;
  publicAccess?: BucketPublicAccess;
  /** The tags that are associated with the bucket. */
  tags?: KeyValuePair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketSchema: Schema<S3Bucket> = s.object<S3Bucket>(
  {
    allowsUnencryptedObjectUploads: s.optional(s.lazy(() => allowsUnencryptedObjectUploadsSchema)),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    defaultServerSideEncryption: s.optional(s.lazy(() => serverSideEncryptionSchema)),
    name: s.optional(s.string()),
    owner: s.optional(s.lazy(() => s3BucketOwnerSchema)),
    publicAccess: s.optional(s.lazy(() => bucketPublicAccessSchema)),
    tags: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
  },
  { additionalProperties: s.json() },
);
