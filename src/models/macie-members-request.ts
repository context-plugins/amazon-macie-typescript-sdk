import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusMacieMembersRequestSchema,
  type StatusMacieMembersRequest,
} from "./status-macie-members-request.js";

export type MacieMembersRequest = {
  /**
   * Specifies the new status for the account. Valid values are: ENABLED, resume all Amazon Macie
   * activities for the account; and, PAUSED, suspend all Macie activities for the account.
   */
  status: StatusMacieMembersRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const macieMembersRequestSchema: Schema<MacieMembersRequest> = s.object<MacieMembersRequest>(
  {
    status: statusMacieMembersRequestSchema,
  },
  { additionalProperties: s.json() },
);
