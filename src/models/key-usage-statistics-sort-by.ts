import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The field to sort the results by. */
export const KeyUsageStatisticsSortBy = {
  AccountId: "accountId",
  Total: "total",
  ServiceLimitValue: "serviceLimitValue",
  FreeTrialStartDate: "freeTrialStartDate",
} as const;
export type KeyUsageStatisticsSortBy =
  | (typeof KeyUsageStatisticsSortBy)[keyof typeof KeyUsageStatisticsSortBy]
  | (string & {});

export const keyUsageStatisticsSortBySchema: EnumSchema<KeyUsageStatisticsSortBy> =
  s.enumOf<KeyUsageStatisticsSortBy>(KeyUsageStatisticsSortBy);
