export type LoanStatus = "ACTIVE" | "CLOSED" | "DELINQUENT";

export interface Loan {
  loanId: string;
  borrowerName: string;
  loanType: string;
  principalAmount: number;
  outstandingAmount: number;
  interestRate: number;
  startDate: string;
  maturityDate: string;
  status: LoanStatus;
}
