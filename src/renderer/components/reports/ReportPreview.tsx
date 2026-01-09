import { PortfolioReport } from "../../../backend/models/Report";

interface Props {
  report: PortfolioReport;
}

const ReportPreview = ({ report }: Props) => {
  return (
    <div style={{ marginTop: "32px" }}>
      <h2>Portfolio ESG Report</h2>

      <h3>ESG Summary</h3>
      <p>Total Loans: {report.esgSummary.totalLoans}</p>
      <p>Green Loans: {report.esgSummary.greenLoans}</p>
      <p>Transition Loans: {report.esgSummary.transitionLoans}</p>
      <p>Non-Green Loans: {report.esgSummary.nonGreenLoans}</p>
      <p>Green Exposure: {report.esgSummary.greenExposurePct}%</p>

      <h3 style={{ marginTop: "24px" }}>Loan Register</h3>
      <table width="100%" cellPadding={6} border={1}>
        <thead>
          <tr>
            <th>Loan ID</th>
            <th>Borrower</th>
            <th>Type</th>
            <th>Principal (₹ Cr)</th>
            <th>ESG</th>
            <th>Health</th>
          </tr>
        </thead>
        <tbody>
          {report.loanRegister.map((row) => (
            <tr key={row.loanId}>
              <td>{row.loanId}</td>
              <td>{row.borrower}</td>
              <td>{row.loanType}</td>
              <td>{row.principalCr.toFixed(2)}</td>
              <td>{row.esgCategory}</td>
              <td>{row.loanHealth}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportPreview;
