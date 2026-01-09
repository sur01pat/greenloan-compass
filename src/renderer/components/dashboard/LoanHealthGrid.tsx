import { LoanWithESG } from "../../services/loanService";

interface Props {
  loans: LoanWithESG[];
}

const healthColor = (health: string) => {
  switch (health) {
    case "GREEN":
      return "#16a34a";
    case "AMBER":
      return "#d97706";
    case "RED":
      return "#dc2626";
    default:
      return "#6b7280";
  }
};

const LoanHealthGrid = ({ loans }: Props) => {
  return (
    <>
      <h2>Loan Health Overview</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "16px"
        }}
      >
        {loans.map((loan) => (
          <div
            key={loan.loanId}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "16px",
              backgroundColor: "#ffffff"
            }}
          >
            <div style={{ fontSize: "13px", color: "#6b7280" }}>
              {loan.loanId}
            </div>

            <div style={{ fontWeight: 600, marginBottom: "8px" }}>
              {loan.borrowerName}
            </div>

            <div
              style={{
                display: "inline-block",
                padding: "4px 10px",
                borderRadius: "12px",
                fontSize: "12px",
                fontWeight: 600,
                color: "white",
                backgroundColor: healthColor(loan.health),
                marginBottom: "8px"
              }}
            >
              {loan.health}
            </div>

            <div style={{ fontSize: "12px", color: "#6b7280" }}>
              ESG Drift: {loan.esgDrift ?? "—"}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default LoanHealthGrid;
