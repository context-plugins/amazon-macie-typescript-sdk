import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assumedRoleSchema, type AssumedRole } from "./assumed-role.js";
import { awsAccountSchema, type AwsAccount } from "./aws-account.js";
import { awsServiceSchema, type AwsService } from "./aws-service.js";
import { federatedUserSchema, type FederatedUser } from "./federated-user.js";
import { iamUserSchema, type IamUser } from "./iam-user.js";
import {
  typeAmazonMacie2FindingsApiSchema,
  type TypeAmazonMacie2FindingsApi,
} from "./type-amazon-macie2-findings-api.js";
import { userIdentityRootSchema, type UserIdentityRoot } from "./user-identity-root.js";

export type UserIdentity = {
  assumedRole?: AssumedRole;
  awsAccount?: AwsAccount;
  awsService?: AwsService;
  federatedUser?: FederatedUser;
  iamUser?: IamUser;
  root?: UserIdentityRoot;
  /** The type of entity that performed the action. */
  type?: TypeAmazonMacie2FindingsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIdentitySchema: Schema<UserIdentity> = s.object<UserIdentity>(
  {
    assumedRole: s.optional(s.lazy(() => assumedRoleSchema)),
    awsAccount: s.optional(s.lazy(() => awsAccountSchema)),
    awsService: s.optional(s.lazy(() => awsServiceSchema)),
    federatedUser: s.optional(s.lazy(() => federatedUserSchema)),
    iamUser: s.optional(s.lazy(() => iamUserSchema)),
    root: s.optional(s.lazy(() => userIdentityRootSchema)),
    type: s.optional(s.lazy(() => typeAmazonMacie2FindingsApiSchema)),
  },
  { additionalProperties: s.json() },
);
