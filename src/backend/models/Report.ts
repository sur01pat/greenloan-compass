import { LoanWithESG } from "../../renderer/services/loanService";

export interface LoanRegisterRow {
  loanId: string;
  borrower: string;
  loanType: string;
  principalCr: number;
  esgCategory: string;
  loanHealth: string;
}

export interface ESGSummary {
  totalLoans: number;
  greenLoans: number;
  transitionLoans: number;
  nonGreenLoans: number;
  greenExposurePct: number;
}

export interface PortfolioReport {
  loanRegister: LoanRegisterRow[];
  esgSummary: ESGSummary;
}
