import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The frequency with which Amazon Macie publishes updates to policy findings for the account. This
 * includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch
 * Events).
 */
export const FindingPublishingFrequency = {
  FifteenMinutes: "FIFTEEN_MINUTES",
  OneHour: "ONE_HOUR",
  SixHours: "SIX_HOURS",
} as const;
export type FindingPublishingFrequency =
  | (typeof FindingPublishingFrequency)[keyof typeof FindingPublishingFrequency]
  | (string & {});

export const findingPublishingFrequencySchema: EnumSchema<FindingPublishingFrequency> =
  s.enumOf<FindingPublishingFrequency>(FindingPublishingFrequency);
