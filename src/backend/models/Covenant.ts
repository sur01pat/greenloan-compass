/**
 * UI-level covenant models
 * (No validation or business logic)
 */

export type CovenantStatus = "OK" | "WATCH" | "BREACH";

export interface Covenant {
  name: string;
  status: CovenantStatus;
  lastReviewed: string;
}

export interface CovenantEvent {
  date: string;
  title: string;
  description: string;
  status: CovenantStatus;
}

export interface CovenantMilestone {
  name: string;
  dueDate: string;
  completed: boolean;
}
