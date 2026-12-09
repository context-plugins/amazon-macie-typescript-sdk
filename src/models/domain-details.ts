import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainDetails = {
  /** The name of the domain. */
  domainName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainDetailsSchema: Schema<DomainDetails> = s.object<DomainDetails>(
  {
    domainName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
