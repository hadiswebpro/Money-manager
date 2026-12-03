export const GOAL_STATUSES = {
  active: "active",
  completed: "completed",
  paused: "paused",
  archived: "archived",
} as const;

export type GoalStatus = (typeof GOAL_STATUSES)[keyof typeof GOAL_STATUSES];

export const GOAL_DEFAULTS = {
  savedAmount: 0,
  status: GOAL_STATUSES.active,
} as const;

export const GOAL_PROGRESS_THRESHOLDS = {
  almostThere: 0.75,
  completed: 1,
} as const;
