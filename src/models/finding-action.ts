import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeSchema, type ActionType } from "./action-type.js";
import { apiCallDetailsSchema, type ApiCallDetails } from "./api-call-details.js";

export type FindingAction = {
  /**
   * The type of action that occurred for the affected resource. This value is typically
   * AWS_API_CALL, which indicates that an entity invoked an API operation for the resource.
   */
  actionType?: ActionType;
  apiCallDetails?: ApiCallDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingActionSchema: Schema<FindingAction> = s.object<FindingAction>(
  {
    actionType: s.optional(s.lazy(() => actionTypeSchema)),
    apiCallDetails: s.optional(s.lazy(() => apiCallDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
