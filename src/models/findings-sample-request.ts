import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingTypeSchema, type FindingType } from "./finding-type.js";

export type FindingsSampleRequest = {
  /**
   * An array of finding types, one for each type of sample finding to create. To create a sample of
   * every type of finding that Amazon Macie supports, don't include this array in your request.
   */
  findingTypes?: FindingType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsSampleRequestSchema: Schema<FindingsSampleRequest> = s.object<FindingsSampleRequest>(
  {
    findingTypes: s.optional(s.array(s.lazy(() => findingTypeSchema))),
  },
  { additionalProperties: s.json() },
);
