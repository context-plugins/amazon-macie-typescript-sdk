import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberSchema, type Member } from "./member.js";

export type ListMembersResponse = {
  /**
   * An array of objects, one for each account that's associated with the administrator account and
   * matches the criteria specified in the request.
   */
  members?: Member[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMembersResponseSchema: Schema<ListMembersResponse> = s.object<ListMembersResponse>(
  {
    members: s.optional(s.array(s.lazy(() => memberSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
