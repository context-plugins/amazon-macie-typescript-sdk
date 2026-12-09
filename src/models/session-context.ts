import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionContextAttributesSchema,
  type SessionContextAttributes,
} from "./session-context-attributes.js";
import { sessionIssuerSchema, type SessionIssuer } from "./session-issuer.js";

export type SessionContext = {
  attributes?: SessionContextAttributes;
  sessionIssuer?: SessionIssuer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionContextSchema: Schema<SessionContext> = s.object<SessionContext>(
  {
    attributes: s.optional(s.lazy(() => sessionContextAttributesSchema)),
    sessionIssuer: s.optional(s.lazy(() => sessionIssuerSchema)),
  },
  { additionalProperties: s.json() },
);
