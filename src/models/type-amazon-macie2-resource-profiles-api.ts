import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a
 * custom data identifier; and, MANAGED, for a managed data identifier.
 */
export const TypeAmazonMacie2ResourceProfilesApi = {
  Custom: "CUSTOM",
  Managed: "MANAGED",
} as const;
export type TypeAmazonMacie2ResourceProfilesApi =
  | (typeof TypeAmazonMacie2ResourceProfilesApi)[keyof typeof TypeAmazonMacie2ResourceProfilesApi]
  | (string & {});

export const typeAmazonMacie2ResourceProfilesApiSchema: EnumSchema<TypeAmazonMacie2ResourceProfilesApi> =
  s.enumOf<TypeAmazonMacie2ResourceProfilesApi>(TypeAmazonMacie2ResourceProfilesApi);
