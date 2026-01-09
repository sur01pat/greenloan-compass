interface Props {
  totalLoans: number;
  totalPrincipalCr: string;
  greenExposurePct: string;
}

const PortfolioSummary = ({
  totalLoans,
  totalPrincipalCr,
  greenExposurePct
}: Props) => {
  return (
    <>
      <h2>Portfolio Overview</h2>

      <div style={{ display: "flex", gap: "24px" }}>
        <div className="card" style={{ flex: 1 }}>
          <p style={{ color: "#6b7280" }}>Total Loans</p>
          <h2>{totalLoans}</h2>
        </div>

        <div className="card" style={{ flex: 1 }}>
          <p style={{ color: "#6b7280" }}>Total Principal</p>
          <h2>₹{totalPrincipalCr} Cr</h2>
        </div>

        <div className="card" style={{ flex: 1 }}>
          <p style={{ color: "#6b7280" }}>Green Exposure</p>
          <h2>{greenExposurePct}%</h2>
        </div>
      </div>
    </>
  );
};

export default PortfolioSummary;
