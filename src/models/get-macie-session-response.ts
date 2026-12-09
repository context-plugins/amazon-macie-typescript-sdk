import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  findingPublishingFrequencySchema,
  type FindingPublishingFrequency,
} from "./finding-publishing-frequency.js";
import {
  statusAmazonMacie2MacieApiSchema,
  type StatusAmazonMacie2MacieApi,
} from "./status-amazon-macie2-macie-api.js";

export type GetMacieSessionResponse = {
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie account was
   * created.
   */
  createdAt?: Date;
  /**
   * The frequency with which Amazon Macie publishes updates to policy findings for the account.
   * This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon
   * CloudWatch Events).
   */
  findingPublishingFrequency?: FindingPublishingFrequency;
  /**
   * The Amazon Resource Name (ARN) of the service-linked role that allows Amazon Macie to monitor
   * and analyze data in Amazon Web Services resources for the account.
   */
  serviceRole?: string;
  /**
   * The current status of the Amazon Macie account. Possible values are: PAUSED, the account is
   * enabled but all Macie activities are suspended (paused) for the account; and, ENABLED, the
   * account is enabled and all Macie activities are enabled for the account.
   */
  status?: StatusAmazonMacie2MacieApi;
  /**
   * The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status
   * or configuration settings for the Amazon Macie account.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMacieSessionResponseSchema: Schema<GetMacieSessionResponse> =
  s.object<GetMacieSessionResponse>(
    {
      createdAt: s.optional(s.dateTime()),
      findingPublishingFrequency: s.optional(s.lazy(() => findingPublishingFrequencySchema)),
      serviceRole: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonMacie2MacieApiSchema)),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
