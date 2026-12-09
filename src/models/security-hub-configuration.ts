import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityHubConfiguration = {
  /**
   * Specifies whether to publish sensitive data findings to Security Hub. If you set this value to
   * true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed
   * by a findings filter. The default value is false.
   */
  publishClassificationFindings: boolean;
  /**
   * Specifies whether to publish policy findings to Security Hub. If you set this value to true,
   * Amazon Macie automatically publishes all new and updated policy findings that weren't
   * suppressed by a findings filter. The default value is true.
   */
  publishPolicyFindings: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityHubConfigurationSchema: Schema<SecurityHubConfiguration> =
  s.object<SecurityHubConfiguration>(
    {
      publishClassificationFindings: s.boolean(),
      publishPolicyFindings: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
