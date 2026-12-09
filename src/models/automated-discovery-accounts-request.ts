import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedDiscoveryAccountUpdateSchema,
  type AutomatedDiscoveryAccountUpdate,
} from "./automated-discovery-account-update.js";

export type AutomatedDiscoveryAccountsRequest = {
  /**
   * An array of objects, one for each account to change the status of automated sensitive data
   * discovery for. Each object specifies the Amazon Web Services account ID for an account and a
   * new status for that account.
   */
  accounts?: AutomatedDiscoveryAccountUpdate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedDiscoveryAccountsRequestSchema: Schema<AutomatedDiscoveryAccountsRequest> =
  s.object<AutomatedDiscoveryAccountsRequest>(
    {
      accounts: s.optional(s.array(s.lazy(() => automatedDiscoveryAccountUpdateSchema))),
    },
    { additionalProperties: s.json() },
  );
