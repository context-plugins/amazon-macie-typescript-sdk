import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the finding. */
export const TypeFinding = {
  SensitiveDataS3ObjectMultiple: "SensitiveData:S3Object/Multiple",
  SensitiveDataS3ObjectFinancial: "SensitiveData:S3Object/Financial",
  SensitiveDataS3ObjectPersonal: "SensitiveData:S3Object/Personal",
  SensitiveDataS3ObjectCredentials: "SensitiveData:S3Object/Credentials",
  SensitiveDataS3ObjectCustomIdentifier: "SensitiveData:S3Object/CustomIdentifier",
  PolicyIamUserS3BucketPublic: "Policy:IAMUser/S3BucketPublic",
  PolicyIamUserS3BucketSharedExternally: "Policy:IAMUser/S3BucketSharedExternally",
  PolicyIamUserS3BucketReplicatedExternally: "Policy:IAMUser/S3BucketReplicatedExternally",
  PolicyIamUserS3BucketEncryptionDisabled: "Policy:IAMUser/S3BucketEncryptionDisabled",
  PolicyIamUserS3BlockPublicAccessDisabled: "Policy:IAMUser/S3BlockPublicAccessDisabled",
  PolicyIamUserS3BucketSharedWithCloudFront: "Policy:IAMUser/S3BucketSharedWithCloudFront",
} as const;
export type TypeFinding = (typeof TypeFinding)[keyof typeof TypeFinding] | (string & {});

export const typeFindingSchema: EnumSchema<TypeFinding> = s.enumOf<TypeFinding>(TypeFinding);
