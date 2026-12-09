import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suppressDataIdentifierSchema, type SuppressDataIdentifier } from "./suppress-data-identifier.js";

export type ResourceProfilesDetectionsRequest = {
  /**
   * An array of objects, one for each custom data identifier or managed data identifier that
   * detected a type of sensitive data to exclude from the bucket's score. To include all sensitive
   * data types in the score, don't specify any values for this array.
   */
  suppressDataIdentifiers?: SuppressDataIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceProfilesDetectionsRequestSchema: Schema<ResourceProfilesDetectionsRequest> =
  s.object<ResourceProfilesDetectionsRequest>(
    {
      suppressDataIdentifiers: s.optional(s.array(s.lazy(() => suppressDataIdentifierSchema))),
    },
    { additionalProperties: s.json() },
  );
