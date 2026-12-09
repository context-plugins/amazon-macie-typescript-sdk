import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of sensitive data that was detected. For example: CREDENTIALS, for credentials data
 * such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for
 * financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health
 * information, such as health insurance identification numbers, or personally identifiable
 * information, such as passport numbers.
 */
export const Category = {
  FinancialInformation: "FINANCIAL_INFORMATION",
  PersonalInformation: "PERSONAL_INFORMATION",
  Credentials: "CREDENTIALS",
  CustomIdentifier: "CUSTOM_IDENTIFIER",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
