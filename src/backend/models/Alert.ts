export type AlertSeverity = "HIGH" | "MEDIUM";

export interface Alert {
  alertId: string;
  loanId: string;
  message: string;
  severity: AlertSeverity;
}
