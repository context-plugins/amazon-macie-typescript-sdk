import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupCountSchema, type GroupCount } from "./group-count.js";

export type GetFindingStatisticsResponse = {
  /**
   * An array of objects, one for each group of findings that matches the filter criteria specified
   * in the request.
   */
  countsByGroup?: GroupCount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingStatisticsResponseSchema: Schema<GetFindingStatisticsResponse> =
  s.object<GetFindingStatisticsResponse>(
    {
      countsByGroup: s.optional(s.array(s.lazy(() => groupCountSchema))),
    },
    { additionalProperties: s.json() },
  );
