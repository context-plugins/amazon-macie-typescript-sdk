import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonMacie2AutomatedDiscoveryApiSchema,
  type StatusAmazonMacie2AutomatedDiscoveryApi,
} from "./status-amazon-macie2-automated-discovery-api.js";

export type AutomatedDiscoveryAccount = {
  /** The Amazon Web Services account ID for the account. */
  accountId?: string;
  /**
   * The current status of automated sensitive data discovery for the account. Possible values are:
   * ENABLED, perform automated sensitive data discovery activities for the account; and, DISABLED,
   * don't perform automated sensitive data discovery activities for the account.
   */
  status?: StatusAmazonMacie2AutomatedDiscoveryApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedDiscoveryAccountSchema: Schema<AutomatedDiscoveryAccount> =
  s.object<AutomatedDiscoveryAccount>(
    {
      accountId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonMacie2AutomatedDiscoveryApiSchema)),
    },
    { additionalProperties: s.json() },
  );
