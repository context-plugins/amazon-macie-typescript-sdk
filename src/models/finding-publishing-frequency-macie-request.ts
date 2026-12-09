import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how often to publish updates to policy findings for the account. This includes
 * publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).
 */
export const FindingPublishingFrequencyMacieRequest = {
  FifteenMinutes: "FIFTEEN_MINUTES",
  OneHour: "ONE_HOUR",
  SixHours: "SIX_HOURS",
} as const;
export type FindingPublishingFrequencyMacieRequest =
  | (typeof FindingPublishingFrequencyMacieRequest)[keyof typeof FindingPublishingFrequencyMacieRequest]
  | (string & {});

export const findingPublishingFrequencyMacieRequestSchema: EnumSchema<FindingPublishingFrequencyMacieRequest> =
  s.enumOf<FindingPublishingFrequencyMacieRequest>(FindingPublishingFrequencyMacieRequest);
