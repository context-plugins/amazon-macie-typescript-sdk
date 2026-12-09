import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageByAccountSchema, type UsageByAccount } from "./usage-by-account.js";

export type UsageRecord = {
  /** The unique identifier for the Amazon Web Services account that the data applies to. */
  accountId?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the free trial of automated
   * sensitive data discovery started for the account. This value is null if automated sensitive
   * data discovery hasn't been enabled for the account.
   */
  automatedDiscoveryFreeTrialStartDate?: Date;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial
   * started for the account.
   */
  freeTrialStartDate?: Date;
  /**
   * An array of objects that contains usage data and quotas for the account. Each object contains
   * the data for a specific usage metric and the corresponding quota.
   */
  usage?: UsageByAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageRecordSchema: Schema<UsageRecord> = s.object<UsageRecord>(
  {
    accountId: s.optional(s.string()),
    automatedDiscoveryFreeTrialStartDate: s.optional(s.dateTime()),
    freeTrialStartDate: s.optional(s.dateTime()),
    usage: s.optional(s.array(s.lazy(() => usageByAccountSchema))),
  },
  { additionalProperties: s.json() },
);
