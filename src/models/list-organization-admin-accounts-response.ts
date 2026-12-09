import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adminAccountSchema, type AdminAccount } from "./admin-account.js";

export type ListOrganizationAdminAccountsResponse = {
  /**
   * An array of objects, one for each delegated Amazon Macie administrator account for the
   * organization. Only one of these accounts can have a status of ENABLED.
   */
  adminAccounts?: AdminAccount[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOrganizationAdminAccountsResponseSchema: Schema<ListOrganizationAdminAccountsResponse> =
  s.object<ListOrganizationAdminAccountsResponse>(
    {
      adminAccounts: s.optional(s.array(s.lazy(() => adminAccountSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
