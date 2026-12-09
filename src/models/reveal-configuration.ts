import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonMacie2RevealConfigurationApiSchema,
  type StatusAmazonMacie2RevealConfigurationApi,
} from "./status-amazon-macie2-reveal-configuration-api.js";

export type RevealConfiguration = {
  /**
   * The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data
   * that's retrieved. The key must be an existing, customer managed, symmetric encryption key
   * that's enabled in the same Amazon Web Services Region as the Amazon Macie account. If this
   * value specifies an alias, it must include the following prefix: alias/. If this value specifies
   * a key that's owned by another Amazon Web Services account, it must specify the ARN of the key
   * or the ARN of the key's alias.
   */
  kmsKeyId?: string;
  /**
   * The status of the configuration for the Amazon Macie account. In a response, possible values
   * are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the
   * configuration is currently disabled for the account. In a request, valid values are: ENABLED,
   * enable the configuration for the account; and, DISABLED, disable the configuration for the
   * account. If you disable the configuration, you also permanently delete current settings that
   * specify how to access affected S3 objects. If your current access method is ASSUME_ROLE, Macie
   * also deletes the external ID and role name cu
   */
  status: StatusAmazonMacie2RevealConfigurationApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revealConfigurationSchema: Schema<RevealConfiguration> = s.object<RevealConfiguration>(
  {
    kmsKeyId: s.optional(s.string()),
    status: statusAmazonMacie2RevealConfigurationApiSchema,
  },
  { additionalProperties: s.json() },
);
