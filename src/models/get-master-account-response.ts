import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invitationSchema, type Invitation } from "./invitation.js";

export type GetMasterAccountResponse = {
  master?: Invitation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMasterAccountResponseSchema: Schema<GetMasterAccountResponse> =
  s.object<GetMasterAccountResponse>(
    {
      master: s.optional(s.lazy(() => invitationSchema)),
    },
    { additionalProperties: s.json() },
  );
