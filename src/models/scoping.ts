import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobScopingBlockSchema, type JobScopingBlock } from "./job-scoping-block.js";

export type Scoping = {
  excludes?: JobScopingBlock;
  includes?: JobScopingBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopingSchema: Schema<Scoping> = s.object<Scoping>(
  {
    excludes: s.optional(s.lazy(() => jobScopingBlockSchema)),
    includes: s.optional(s.lazy(() => jobScopingBlockSchema)),
  },
  { additionalProperties: s.json() },
);
