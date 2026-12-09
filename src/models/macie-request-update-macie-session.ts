import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  findingPublishingFrequencyMacieRequestSchema,
  type FindingPublishingFrequencyMacieRequest,
} from "./finding-publishing-frequency-macie-request.js";
import {
  statusMacieRequestUpdateMacieSessionSchema,
  type StatusMacieRequestUpdateMacieSession,
} from "./status-macie-request-update-macie-session.js";

export type MacieRequestUpdateMacieSession = {
  /**
   * Specifies how often to publish updates to policy findings for the account. This includes
   * publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).
   */
  findingPublishingFrequency?: FindingPublishingFrequencyMacieRequest;
  /**
   * Specifies a new status for the account. Valid values are: ENABLED, resume all Amazon Macie
   * activities for the account; and, PAUSED, suspend all Macie activities for the account.
   */
  status?: StatusMacieRequestUpdateMacieSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const macieRequestUpdateMacieSessionSchema: Schema<MacieRequestUpdateMacieSession> =
  s.object<MacieRequestUpdateMacieSession>(
    {
      findingPublishingFrequency: s.optional(s.lazy(() => findingPublishingFrequencyMacieRequestSchema)),
      status: s.optional(s.lazy(() => statusMacieRequestUpdateMacieSessionSchema)),
    },
    { additionalProperties: s.json() },
  );
