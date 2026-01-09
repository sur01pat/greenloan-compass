import { Loan } from "../models/Loan";

export type LoanHealth = "GREEN" | "AMBER" | "RED";

export const calculateLoanHealth = (loan: Loan): LoanHealth => {
  if (loan.status === "DELINQUENT") {
    return "RED";
  }

  if (loan.outstandingAmount / loan.principalAmount > 0.9) {
    return "AMBER";
  }

  return "GREEN";
};
