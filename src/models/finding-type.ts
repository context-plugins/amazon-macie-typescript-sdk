import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FindingType = {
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
export type FindingType = (typeof FindingType)[keyof typeof FindingType] | (string & {});

export const findingTypeSchema: EnumSchema<FindingType> = s.enumOf<FindingType>(FindingType);
