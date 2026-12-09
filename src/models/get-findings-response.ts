import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSchema, type Finding } from "./finding.js";

export type GetFindingsResponse = {
  /**
   * An array of objects, one for each finding that matches the criteria specified in the request.
   */
  findings?: Finding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingsResponseSchema: Schema<GetFindingsResponse> = s.object<GetFindingsResponse>(
  {
    findings: s.optional(s.array(s.lazy(() => findingSchema))),
  },
  { additionalProperties: s.json() },
);
