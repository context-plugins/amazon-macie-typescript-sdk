import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monthlyScheduleSchema, type MonthlySchedule } from "./monthly-schedule.js";
import { weeklyScheduleSchema, type WeeklySchedule } from "./weekly-schedule.js";

export type JobScheduleFrequency = {
  dailySchedule?: Record<string, unknown>;
  monthlySchedule?: MonthlySchedule;
  weeklySchedule?: WeeklySchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobScheduleFrequencySchema: Schema<JobScheduleFrequency> = s.object<JobScheduleFrequency>(
  {
    dailySchedule: s.optional(s.record(s.string(), s.unknown())),
    monthlySchedule: s.optional(s.lazy(() => monthlyScheduleSchema)),
    weeklySchedule: s.optional(s.lazy(() => weeklyScheduleSchema)),
  },
  { additionalProperties: s.json() },
);
