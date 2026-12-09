import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of action that occurred for the affected resource. This value is typically AWS_API_CALL,
 * which indicates that an entity invoked an API operation for the resource.
 */
export const ActionType = {
  AwsApiCall: "AWS_API_CALL",
} as const;
export type ActionType = (typeof ActionType)[keyof typeof ActionType] | (string & {});

export const actionTypeSchema: EnumSchema<ActionType> = s.enumOf<ActionType>(ActionType);
