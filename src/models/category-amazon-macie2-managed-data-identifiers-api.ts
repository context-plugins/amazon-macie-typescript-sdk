import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of sensitive data that the managed data identifier detects: CREDENTIALS, for
 * credentials data such as private keys or Amazon Web Services secret access keys;
 * FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION,
 * for personal health information, such as health insurance identification numbers, or personally
 * identifiable information, such as passport numbers.
 */
export const CategoryAmazonMacie2ManagedDataIdentifiersApi = {
  FinancialInformation: "FINANCIAL_INFORMATION",
  PersonalInformation: "PERSONAL_INFORMATION",
  Credentials: "CREDENTIALS",
  CustomIdentifier: "CUSTOM_IDENTIFIER",
} as const;
export type CategoryAmazonMacie2ManagedDataIdentifiersApi =
  | (typeof CategoryAmazonMacie2ManagedDataIdentifiersApi)[keyof typeof CategoryAmazonMacie2ManagedDataIdentifiersApi]
  | (string & {});

export const categoryAmazonMacie2ManagedDataIdentifiersApiSchema: EnumSchema<CategoryAmazonMacie2ManagedDataIdentifiersApi> =
  s.enumOf<CategoryAmazonMacie2ManagedDataIdentifiersApi>(CategoryAmazonMacie2ManagedDataIdentifiersApi);
