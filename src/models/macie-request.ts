import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  findingPublishingFrequencyMacieRequestSchema,
  type FindingPublishingFrequencyMacieRequest,
} from "./finding-publishing-frequency-macie-request.js";
import { statusMacieRequestSchema, type StatusMacieRequest } from "./status-macie-request.js";

export type MacieRequest = {
  /** A unique, case-sensitive token that you provide to ensure the idempotency of the request. */
  clientToken?: string;
  /**
   * Specifies how often to publish updates to policy findings for the account. This includes
   * publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).
   */
  findingPublishingFrequency?: FindingPublishingFrequencyMacieRequest;
  /**
   * Specifies the new status for the account. To enable Amazon Macie and start all Macie activities
   * for the account, set this value to ENABLED.
   */
  status?: StatusMacieRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const macieRequestSchema: Schema<MacieRequest> = s.object<MacieRequest>(
  {
    clientToken: s.optional(s.string()),
    findingPublishingFrequency: s.optional(s.lazy(() => findingPublishingFrequencyMacieRequestSchema)),
    status: s.optional(s.lazy(() => statusMacieRequestSchema)),
  },
  { additionalProperties: s.json() },
);
