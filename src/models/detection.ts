import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonMacie2ResourceProfilesApiSchema,
  type TypeAmazonMacie2ResourceProfilesApi,
} from "./type-amazon-macie2-resource-profiles-api.js";

export type Detection = {
  /**
   * If the sensitive data was detected by a custom data identifier, the Amazon Resource Name (ARN)
   * of the custom data identifier that detected the data. Otherwise, this value is null.
   */
  arn?: string;
  /** The total number of occurrences of the sensitive data. */
  count?: number;
  /**
   * The unique identifier for the custom data identifier or managed data identifier that detected
   * the sensitive data. For additional details about a specified managed data identifier, see Using
   * managed data identifiers in the Amazon Macie User Guide.
   */
  id?: string;
  /**
   * The name of the custom data identifier or managed data identifier that detected the sensitive
   * data. For a managed data identifier, this value is the same as the unique identifier (id).
   */
  name?: string;
  /**
   * Specifies whether occurrences of this type of sensitive data are excluded (true) or included
   * (false) in the bucket's sensitivity score, if the score is calculated by Amazon Macie.
   */
  suppressed?: boolean;
  /**
   * The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for
   * a custom data identifier; and, MANAGED, for a managed data identifier.
   */
  type?: TypeAmazonMacie2ResourceProfilesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionSchema: Schema<Detection> = s.object<Detection>(
  {
    arn: s.optional(s.string()),
    count: s.optional(s.int()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    suppressed: s.optional(s.boolean()),
    type: s.optional(s.lazy(() => typeAmazonMacie2ResourceProfilesApiSchema)),
  },
  { additionalProperties: s.json() },
);
