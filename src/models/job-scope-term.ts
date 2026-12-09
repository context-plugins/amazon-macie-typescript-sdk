import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { simpleScopeTermSchema, type SimpleScopeTerm } from "./simple-scope-term.js";
import { tagScopeTermSchema, type TagScopeTerm } from "./tag-scope-term.js";

export type JobScopeTerm = {
  simpleScopeTerm?: SimpleScopeTerm;
  tagScopeTerm?: TagScopeTerm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobScopeTermSchema: Schema<JobScopeTerm> = s.object<JobScopeTerm>(
  {
    simpleScopeTerm: s.optional(s.lazy(() => simpleScopeTermSchema)),
    tagScopeTerm: s.optional(s.lazy(() => tagScopeTermSchema)),
  },
  { additionalProperties: s.json() },
);
