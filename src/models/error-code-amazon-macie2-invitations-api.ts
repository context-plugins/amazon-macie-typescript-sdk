import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of the issue or delay in processing the request. */
export const ErrorCodeAmazonMacie2InvitationsApi = {
  ClientError: "ClientError",
  InternalError: "InternalError",
} as const;
export type ErrorCodeAmazonMacie2InvitationsApi =
  | (typeof ErrorCodeAmazonMacie2InvitationsApi)[keyof typeof ErrorCodeAmazonMacie2InvitationsApi]
  | (string & {});

export const errorCodeAmazonMacie2InvitationsApiSchema: EnumSchema<ErrorCodeAmazonMacie2InvitationsApi> =
  s.enumOf<ErrorCodeAmazonMacie2InvitationsApi>(ErrorCodeAmazonMacie2InvitationsApi);
