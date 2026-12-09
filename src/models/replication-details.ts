import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationDetails = {
  /**
   * Specifies whether the bucket is configured to replicate one or more objects to any destination.
   */
  replicated?: boolean;
  /**
   * Specifies whether the bucket is configured to replicate one or more objects to a bucket for an
   * Amazon Web Services account that isn't part of your Amazon Macie organization. An Amazon Macie
   * organization is a set of Macie accounts that are centrally managed as a group of related
   * accounts through Organizations or by Macie invitation.
   */
  replicatedExternally?: boolean;
  /**
   * An array of Amazon Web Services account IDs, one for each Amazon Web Services account that owns
   * a bucket that the bucket is configured to replicate one or more objects to.
   */
  replicationAccounts?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationDetailsSchema: Schema<ReplicationDetails> = s.object<ReplicationDetails>(
  {
    replicated: s.optional(s.boolean()),
    replicatedExternally: s.optional(s.boolean()),
    replicationAccounts: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
