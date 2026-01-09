import loans from "../../../assets/sample-data/loans.json";

export interface ESGInfo {
  category: "GREEN" | "TRANSITION" | "NON_GREEN";
  score: number;
}

export interface LoanWithESG {
  loanId: string;
  borrowerName: string;
  loanType: string;
  principalAmount: number; // rupees
  interestRate: number;
  status: string;

  esg: ESGInfo;
  health: "GREEN" | "AMBER" | "RED";
  esgDrift?: string;
}

/**
 * UI-focused loan enrichment.
 * No engines, no rules.
 * Uses principalAmount directly from data (₹).
 */
export const getLoansWithESG = (): LoanWithESG[] => {
  return loans.map((loan: any) => {
    // ✅ CORRECT: principal already in rupees
    const principalAmount = loan.principalAmount;

    // Static ESG classification (demo-safe)
    let esgCategory: ESGInfo["category"] = "GREEN";
    let esgScore = 85;
    let health: LoanWithESG["health"] = "GREEN";
    let esgDrift: string | undefined = "ON_TRACK";

    if (loan.loanId === "LN-003") {
      esgCategory = "TRANSITION";
      esgScore = 62;
      health = "RED";
      esgDrift = undefined;
    }

    if (loan.loanId === "LN-002") {
      esgCategory = "GREEN";
      esgScore = 78;
      health = "GREEN";
      esgDrift = "CRITICAL";
    }

    return {
      loanId: loan.loanId,
      borrowerName: loan.borrowerName,
      loanType: loan.loanType,
      principalAmount,
      interestRate: loan.interestRate,
      status: loan.status,

      esg: {
        category: esgCategory,
        score: esgScore
      },
      health,
      esgDrift
    };
  });
};
