import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrievalModeUpdateRetrievalConfigurationSchema,
  type RetrievalModeUpdateRetrievalConfiguration,
} from "./retrieval-mode-update-retrieval-configuration.js";

export type UpdateRetrievalConfiguration = {
  /**
   * The access method to use when retrieving sensitive data from affected S3 objects. Valid values
   * are: ASSUME_ROLE, assume an IAM role that is in the affected Amazon Web Services account and
   * delegates access to Amazon Macie; and, CALLER_CREDENTIALS, use the credentials of the IAM user
   * who requests the sensitive data. If you specify ASSUME_ROLE, also specify the name of an
   * existing IAM role for Macie to assume (roleName). If you change this value from ASSUME_ROLE to
   * CALLER_CREDENTIALS for an existing configuration, Macie permanently deletes the external ID and
   * role name currently specified for the
   */
  retrievalMode: RetrievalModeUpdateRetrievalConfiguration;
  /**
   * The name of the IAM role that is in the affected Amazon Web Services account and Amazon Macie
   * is allowed to assume when retrieving sensitive data from affected S3 objects for the account.
   * The trust and permissions policies for the role must meet all requirements for Macie to assume
   * the role.
   */
  roleName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRetrievalConfigurationSchema: Schema<UpdateRetrievalConfiguration> =
  s.object<UpdateRetrievalConfiguration>(
    {
      retrievalMode: retrievalModeUpdateRetrievalConfigurationSchema,
      roleName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
