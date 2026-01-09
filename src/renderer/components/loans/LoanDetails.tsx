import { LoanWithESG } from "../../services/loanService";
import CovenantsPanel from "./CovenantsPanel";
import ESGScorecard from "./ESGScorecard";

import CovenantTimeline from "../covenants/CovenantTimeline";
import MilestoneTracker from "../covenants/MilestoneTracker";

interface Covenant {
  name: string;
  status: "OK" | "WATCH" | "BREACH";
  lastReviewed: string;
}

interface CovenantEvent {
  date: string;
  title: string;
  description: string;
  status: "OK" | "WATCH" | "BREACH";
}

interface Milestone {
  name: string;
  dueDate: string;
  completed: boolean;
}

interface Props {
  loan: LoanWithESG;
}

const LoanDetails = ({ loan }: Props) => {
  // UI-only mock covenants
  const mockCovenants: Covenant[] =
    loan.loanId === "LN-003"
      ? [
          {
            name: "Minimum Energy Efficiency Rating",
            status: "BREACH",
            lastReviewed: "2025-12-15"
          },
          {
            name: "Quarterly Sustainability Report",
            status: "WATCH",
            lastReviewed: "2025-12-20"
          }
        ]
      : [
          {
            name: "Annual ESG Disclosure",
            status: "OK",
            lastReviewed: "2025-12-01"
          },
          {
            name: "CO₂ Reduction Target",
            status: "OK",
            lastReviewed: "2025-12-10"
          }
        ];

  // UI-only covenant timeline (🔑 explicitly typed)
  const mockTimeline: CovenantEvent[] =
    loan.loanId === "LN-003"
      ? [
          {
            date: "2025-10-01",
            title: "Covenant Breach Identified",
            description:
              "Energy efficiency targets not met for Q3",
            status: "BREACH"
          },
          {
            date: "2025-11-15",
            title: "Remediation Plan Submitted",
            description:
              "Borrower submitted corrective action plan",
            status: "WATCH"
          }
        ]
      : [
          {
            date: "2025-09-30",
            title: "Covenant Review",
            description:
              "All sustainability covenants satisfied",
            status: "OK"
          }
        ];

  // UI-only milestones (explicitly typed for consistency)
  const mockMilestones: Milestone[] =
    loan.loanId === "LN-003"
      ? [
          {
            name: "Retrofit HVAC Systems",
            dueDate: "2026-03-31",
            completed: false
          },
          {
            name: "Solar Panel Installation",
            dueDate: "2025-12-31",
            completed: true
          }
        ]
      : [
          {
            name: "Annual ESG Audit",
            dueDate: "2025-12-31",
            completed: true
          },
          {
            name: "Emission Reduction Certification",
            dueDate: "2026-06-30",
            completed: false
          }
        ];

  return (
    <>
      <h3>Loan Details</h3>

      <p>
        <strong>Loan ID:</strong> {loan.loanId}
      </p>
      <p>
        <strong>Borrower:</strong> {loan.borrowerName}
      </p>
      <p>
        <strong>Status:</strong> {loan.status}
      </p>
      <p>
        <strong>Interest Rate:</strong> {loan.interestRate}%
      </p>

      <hr style={{ margin: "16px 0" }} />

      <ESGScorecard loan={loan} />

      <hr style={{ margin: "16px 0" }} />

      <CovenantsPanel covenants={mockCovenants} />

      <hr style={{ margin: "16px 0" }} />

      <CovenantTimeline events={mockTimeline} />

      <hr style={{ margin: "16px 0" }} />

      <MilestoneTracker milestones={mockMilestones} />
    </>
  );
};

export default LoanDetails;


