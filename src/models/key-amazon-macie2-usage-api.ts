import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The field to use in the condition. */
export const KeyAmazonMacie2UsageApi = {
  AccountId: "accountId",
  ServiceLimit: "serviceLimit",
  FreeTrialStartDate: "freeTrialStartDate",
  Total: "total",
} as const;
export type KeyAmazonMacie2UsageApi =
  | (typeof KeyAmazonMacie2UsageApi)[keyof typeof KeyAmazonMacie2UsageApi]
  | (string & {});

export const keyAmazonMacie2UsageApiSchema: EnumSchema<KeyAmazonMacie2UsageApi> =
  s.enumOf<KeyAmazonMacie2UsageApi>(KeyAmazonMacie2UsageApi);
