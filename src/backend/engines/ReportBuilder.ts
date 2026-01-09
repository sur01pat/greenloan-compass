import { LoanWithESG } from "../../renderer/services/loanService";
import { PortfolioReport } from "../models/Report";

export const buildPortfolioReport = (
  loans: LoanWithESG[]
): PortfolioReport => {
  const loanRegister = loans.map((loan) => ({
    loanId: loan.loanId,
    borrower: loan.borrowerName,
    loanType: loan.loanType,
    principalCr: loan.principalAmount / 1_000_000,
    esgCategory: loan.esg.category,
    loanHealth: loan.health
  }));

  const totalPrincipal = loans.reduce(
    (sum, loan) => sum + loan.principalAmount,
    0
  );

  const greenPrincipal = loans
    .filter((l) => l.esg.category === "GREEN")
    .reduce((sum, l) => sum + l.principalAmount, 0);

  const esgSummary = {
    totalLoans: loans.length,
    greenLoans: loans.filter((l) => l.esg.category === "GREEN").length,
    transitionLoans: loans.filter((l) => l.esg.category === "TRANSITION").length,
    nonGreenLoans: loans.filter((l) => l.esg.category === "NON_GREEN").length,
    greenExposurePct: Number(
      ((greenPrincipal / totalPrincipal) * 100).toFixed(1)
    )
  };

  return { loanRegister, esgSummary };
};
