import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedDiscoveryAccountSchema,
  type AutomatedDiscoveryAccount,
} from "./automated-discovery-account.js";

export type ListAutomatedDiscoveryAccountsResponse = {
  /**
   * An array of objects, one for each account specified in the request. Each object specifies the
   * Amazon Web Services account ID for an account and the current status of automated sensitive
   * data discovery for that account.
   */
  items?: AutomatedDiscoveryAccount[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomatedDiscoveryAccountsResponseSchema: Schema<ListAutomatedDiscoveryAccountsResponse> =
  s.object<ListAutomatedDiscoveryAccountsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => automatedDiscoveryAccountSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
