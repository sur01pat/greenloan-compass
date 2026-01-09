import { LoanWithESG } from "../../services/loanService";

interface Props {
  loan: LoanWithESG;
}

const categoryColor = (category: string) => {
  switch (category) {
    case "GREEN":
      return "#16a34a";
    case "TRANSITION":
      return "#d97706";
    case "NON_GREEN":
      return "#dc2626";
    default:
      return "#6b7280";
  }
};

const ESGScorecard = ({ loan }: Props) => {
  return (
    <>
      <h3>ESG Scorecard</h3>

      <div
        style={{
          display: "flex",
          gap: "24px",
          alignItems: "center",
          marginBottom: "16px"
        }}
      >
        <div>
          <div style={{ fontSize: "32px", fontWeight: 700 }}>
            {loan.esg.score}
          </div>
          <div style={{ fontSize: "13px", color: "#6b7280" }}>
            ESG Score
          </div>
        </div>

        <span
          style={{
            backgroundColor: categoryColor(loan.esg.category),
            color: "white",
            padding: "6px 14px",
            borderRadius: "14px",
            fontWeight: 600,
            fontSize: "13px"
          }}
        >
          {loan.esg.category}
        </span>
      </div>

      <p style={{ color: "#6b7280", fontSize: "14px" }}>
        This score reflects the loan’s environmental classification at
        origination based on sector and sustainability criteria.
      </p>
    </>
  );
};

export default ESGScorecard;
