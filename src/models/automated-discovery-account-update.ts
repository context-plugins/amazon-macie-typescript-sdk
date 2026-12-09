import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAutomatedDiscoveryAccountUpdateSchema,
  type StatusAutomatedDiscoveryAccountUpdate,
} from "./status-automated-discovery-account-update.js";

export type AutomatedDiscoveryAccountUpdate = {
  /** The Amazon Web Services account ID for the account. */
  accountId?: string;
  /**
   * The new status of automated sensitive data discovery for the account. Valid values are:
   * ENABLED, perform automated sensitive data discovery activities for the account; and, DISABLED,
   * don't perform automated sensitive data discovery activities for the account.
   */
  status?: StatusAutomatedDiscoveryAccountUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedDiscoveryAccountUpdateSchema: Schema<AutomatedDiscoveryAccountUpdate> =
  s.object<AutomatedDiscoveryAccountUpdate>(
    {
      accountId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAutomatedDiscoveryAccountUpdateSchema)),
    },
    { additionalProperties: s.json() },
  );
