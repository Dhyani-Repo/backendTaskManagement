// backend/constants/index.ts

export const UserRoles = {
  ADMIN: "ADMIN",
  USER: "USER",
  MANAGER: "MANAGER",
} as const;
export type UserRoles = typeof UserRoles[keyof typeof UserRoles];

export const TaskStatus = {
  PENDING: "PENDING",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
} as const;
export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];

export const TaskPriority = {
  CRITICAL: "CRITICAL",
  HIGH: "HIGH",
  LOW: "LOW",
  LOWEST: "LOWEST",
} as const;
export type TaskPriority = typeof TaskPriority[keyof typeof TaskPriority];
