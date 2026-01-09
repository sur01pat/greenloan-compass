import { LoanWithESG } from "../../renderer/services/loanService";
import { Alert } from "../models/Alert";

export const generateAlerts = (loans: LoanWithESG[]): Alert[] => {
  const alerts: Alert[] = [];

  loans.forEach((loan) => {
    if (loan.health === "RED") {
      alerts.push({
        alertId: `ALERT-${loan.loanId}-HEALTH`,
        loanId: loan.loanId,
        message: "Loan is delinquent or high risk",
        severity: "HIGH"
      });
    }

    if (loan.esgDrift === "CRITICAL") {
      alerts.push({
        alertId: `ALERT-${loan.loanId}-ESG`,
        loanId: loan.loanId,
        message: "Critical ESG performance drift detected",
        severity: "HIGH"
      });
    }

    if (loan.esgDrift === "DRIFTING") {
      alerts.push({
        alertId: `ALERT-${loan.loanId}-ESG`,
        loanId: loan.loanId,
        message: "ESG performance drifting from targets",
        severity: "MEDIUM"
      });
    }
  });

  return alerts;
};
