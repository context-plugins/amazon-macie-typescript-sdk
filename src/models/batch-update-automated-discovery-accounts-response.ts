import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedDiscoveryAccountUpdateErrorSchema,
  type AutomatedDiscoveryAccountUpdateError,
} from "./automated-discovery-account-update-error.js";

export type BatchUpdateAutomatedDiscoveryAccountsResponse = {
  /**
   * An array of objects, one for each account whose status wasn't changed. Each object identifies
   * the account and explains why the status of automated sensitive data discovery wasn't changed
   * for the account. This value is null if the request succeeded for all specified accounts.
   */
  errors?: AutomatedDiscoveryAccountUpdateError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateAutomatedDiscoveryAccountsResponseSchema: Schema<BatchUpdateAutomatedDiscoveryAccountsResponse> =
  s.object<BatchUpdateAutomatedDiscoveryAccountsResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => automatedDiscoveryAccountUpdateErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
