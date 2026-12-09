import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryAmazonMacie2ManagedDataIdentifiersApiSchema,
  type CategoryAmazonMacie2ManagedDataIdentifiersApi,
} from "./category-amazon-macie2-managed-data-identifiers-api.js";

export type ManagedDataIdentifierSummary = {
  /**
   * The category of sensitive data that the managed data identifier detects: CREDENTIALS, for
   * credentials data such as private keys or Amazon Web Services secret access keys;
   * FINANCIAL_INFORMATION, for financial data such as credit card numbers; or,
   * PERSONAL_INFORMATION, for personal health information, such as health insurance identification
   * numbers, or personally identifiable information, such as passport numbers.
   */
  category?: CategoryAmazonMacie2ManagedDataIdentifiersApi;
  /**
   * The unique identifier for the managed data identifier. This is a string that describes the type
   * of sensitive data that the managed data identifier detects. For example: OPENSSH_PRIVATE_KEY
   * for OpenSSH private keys, CREDIT_CARD_NUMBER for credit card numbers, or USA_PASSPORT_NUMBER
   * for US passport numbers.
   */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedDataIdentifierSummarySchema: Schema<ManagedDataIdentifierSummary> =
  s.object<ManagedDataIdentifierSummary>(
    {
      category: s.optional(s.lazy(() => categoryAmazonMacie2ManagedDataIdentifiersApiSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
