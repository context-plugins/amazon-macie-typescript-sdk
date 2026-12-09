import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoryFindingSchema, type CategoryFinding } from "./category-finding.js";
import { classificationDetailsSchema, type ClassificationDetails } from "./classification-details.js";
import { policyDetailsSchema, type PolicyDetails } from "./policy-details.js";
import { resourcesAffectedSchema, type ResourcesAffected } from "./resources-affected.js";
import {
  severityAmazonMacie2FindingsApiSchema,
  type SeverityAmazonMacie2FindingsApi,
} from "./severity-amazon-macie2-findings-api.js";
import { typeFindingSchema, type TypeFinding } from "./type-finding.js";

export type Finding = {
  /**
   * The unique identifier for the Amazon Web Services account that the finding applies to. This is
   * typically the account that owns the affected resource.
   */
  accountId?: string;
  /** Specifies whether the finding is archived (suppressed). */
  archived?: boolean;
  /**
   * The category of the finding. Possible values are: CLASSIFICATION, for a sensitive data finding;
   * and, POLICY, for a policy finding.
   */
  category?: CategoryFinding;
  classificationDetails?: ClassificationDetails;
  /**
   * The total number of occurrences of the finding. For sensitive data findings, this value is
   * always 1. All sensitive data findings are considered unique.
   */
  count?: number;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when Amazon Macie created the finding.
   */
  createdAt?: Date;
  /** The description of the finding. */
  description?: string;
  /**
   * The unique identifier for the finding. This is a random string that Amazon Macie generates and
   * assigns to a finding when it creates the finding.
   */
  id?: string;
  /** The Amazon Web Services partition that Amazon Macie created the finding in. */
  partition?: string;
  policyDetails?: PolicyDetails;
  /** The Amazon Web Services Region that Amazon Macie created the finding in. */
  region?: string;
  resourcesAffected?: ResourcesAffected;
  /**
   * Specifies whether the finding is a sample finding. A sample finding is a finding that uses
   * example data to demonstrate what a finding might contain.
   */
  sample?: boolean;
  /** The version of the schema that was used to define the data structures in the finding. */
  schemaVersion?: string;
  severity?: SeverityAmazonMacie2FindingsApi;
  /** The brief description of the finding. */
  title?: string;
  /** The type of the finding. */
  type?: TypeFinding;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when Amazon Macie last updated the
   * finding. For sensitive data findings, this value is the same as the value for the createdAt
   * property. All sensitive data findings are considered new.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSchema: Schema<Finding> = s.object<Finding>(
  {
    accountId: s.optional(s.string()),
    archived: s.optional(s.boolean()),
    category: s.optional(s.lazy(() => categoryFindingSchema)),
    classificationDetails: s.optional(s.lazy(() => classificationDetailsSchema)),
    count: s.optional(s.int()),
    createdAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    id: s.optional(s.string()),
    partition: s.optional(s.string()),
    policyDetails: s.optional(s.lazy(() => policyDetailsSchema)),
    region: s.optional(s.string()),
    resourcesAffected: s.optional(s.lazy(() => resourcesAffectedSchema)),
    sample: s.optional(s.boolean()),
    schemaVersion: s.optional(s.string()),
    severity: s.optional(s.lazy(() => severityAmazonMacie2FindingsApiSchema)),
    title: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeFindingSchema)),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
