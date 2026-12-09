import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingActionSchema, type FindingAction } from "./finding-action.js";
import { findingActorSchema, type FindingActor } from "./finding-actor.js";

export type PolicyDetails = {
  action?: FindingAction;
  actor?: FindingActor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyDetailsSchema: Schema<PolicyDetails> = s.object<PolicyDetails>(
  {
    action: s.optional(s.lazy(() => findingActionSchema)),
    actor: s.optional(s.lazy(() => findingActorSchema)),
  },
  { additionalProperties: s.json() },
);
