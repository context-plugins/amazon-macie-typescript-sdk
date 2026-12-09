import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeOrganizationConfigurationResponse = {
  /**
   * Specifies whether Amazon Macie is enabled automatically for accounts that are added to the
   * organization.
   */
  autoEnable?: boolean;
  /**
   * Specifies whether the maximum number of Amazon Macie member accounts are part of the
   * organization.
   */
  maxAccountLimitReached?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConfigurationResponseSchema: Schema<DescribeOrganizationConfigurationResponse> =
  s.object<DescribeOrganizationConfigurationResponse>(
    {
      autoEnable: s.optional(s.boolean()),
      maxAccountLimitReached: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
