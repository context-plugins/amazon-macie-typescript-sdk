import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of entity that performed the action. */
export const TypeAmazonMacie2FindingsApi = {
  AssumedRole: "AssumedRole",
  IamUser: "IAMUser",
  FederatedUser: "FederatedUser",
  Root: "Root",
  AwsAccount: "AWSAccount",
  AwsService: "AWSService",
} as const;
export type TypeAmazonMacie2FindingsApi =
  | (typeof TypeAmazonMacie2FindingsApi)[keyof typeof TypeAmazonMacie2FindingsApi]
  | (string & {});

export const typeAmazonMacie2FindingsApiSchema: EnumSchema<TypeAmazonMacie2FindingsApi> =
  s.enumOf<TypeAmazonMacie2FindingsApi>(TypeAmazonMacie2FindingsApi);
