import { LoanWithESG } from "../../services/loanService";

interface Props {
  loans: LoanWithESG[];
  onSelectLoan: (loan: LoanWithESG) => void;
}

const LoanList = ({ loans, onSelectLoan }: Props) => {
  return (
    <div>
      <h2>Loans</h2>
      <table width="100%" cellPadding={8} border={1}>
        <thead>
          <tr>
            <th>Loan ID</th>
            <th>Borrower</th>
            <th>Type</th>
            <th>Principal (₹ Cr)</th>
            <th>ESG</th>
            <th>Health</th>
            <th>ESG Drift</th>

          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr
              key={loan.loanId}
              style={{ cursor: "pointer" }}
              onClick={() => onSelectLoan(loan)}
            >
              <td>{loan.loanId}</td>
              <td>{loan.borrowerName}</td>
              <td>{loan.loanType}</td>
              <td>{(loan.principalAmount / 1_000_000).toFixed(2)}</td>
              <td>{loan.esg.category}</td>
              <td>{loan.health}</td>
              <td>{loan.esgDrift ?? "-"}</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LoanList;

