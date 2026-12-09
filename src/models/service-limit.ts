import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type ServiceLimit = {
  /**
   * Specifies whether the account has met the quota that corresponds to the metric specified by the
   * UsageByAccount.type field in the response.
   */
  isServiceLimited?: boolean;
  /** The unit of measurement for the value specified by the value field. */
  unit?: Unit;
  /** The value for the metric specified by the UsageByAccount.type field in the response. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLimitSchema: Schema<ServiceLimit> = s.object<ServiceLimit>(
  {
    isServiceLimited: s.optional(s.boolean()),
    unit: s.optional(s.lazy(() => unitSchema)),
    value: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
