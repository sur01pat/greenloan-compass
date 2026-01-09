import { useState } from "react";

import { getLoansWithESG, LoanWithESG } from "./services/loanService";

import PortfolioSummary from "./components/dashboard/PortfolioSummary";
import ESGExposureChart from "./components/dashboard/ESGExposureChart";
import LoanHealthGrid from "./components/dashboard/LoanHealthGrid";
import AlertsPanel from "./components/dashboard/AlertsPanel";
import LoanList from "./components/loans/LoanList";
import LoanDetails from "./components/loans/LoanDetails";
import ReportPreview from "./components/reports/ReportPreview";
import ExportButton from "./components/reports/ExportButton";

import { buildPortfolioReport } from "../backend/engines/ReportBuilder";
import { generateAlerts } from "../backend/engines/AlertEngine";

const App = () => {
  const loans = getLoansWithESG();
  const [selectedLoan, setSelectedLoan] = useState<LoanWithESG | null>(null);

  const totalLoans = loans.length;
  const totalPrincipal = loans.reduce(
    (sum, loan) => sum + loan.principalAmount,
    0
  );

  const greenPrincipal = loans
    .filter((loan) => loan.esg.category === "GREEN")
    .reduce((sum, loan) => sum + loan.principalAmount, 0);

  const transitionPrincipal = loans
    .filter((loan) => loan.esg.category === "TRANSITION")
    .reduce((sum, loan) => sum + loan.principalAmount, 0);

  const nonGreenPrincipal =
    totalPrincipal - greenPrincipal - transitionPrincipal;

  const greenPct = Number(((greenPrincipal / totalPrincipal) * 100).toFixed(1));
  const transitionPct = Number(
    ((transitionPrincipal / totalPrincipal) * 100).toFixed(1)
  );
  const nonGreenPct = Number(
    ((nonGreenPrincipal / totalPrincipal) * 100).toFixed(1)
  );

  const alerts = generateAlerts(loans);
  const report = buildPortfolioReport(loans);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px" }}>
      <h1>GreenLoan Compass</h1>
      <p style={{ color: "#6b7280" }}>
        ESG-aware loan monitoring dashboard
      </p>

      <div className="card">
        <PortfolioSummary
          totalLoans={totalLoans}
          totalPrincipalCr={(totalPrincipal / 1_000_000).toFixed(2)}
          greenExposurePct={greenPct.toString()}
        />
      </div>

      <div className="card">
        <ESGExposureChart
          greenPct={greenPct}
          transitionPct={transitionPct}
          nonGreenPct={nonGreenPct}
        />
      </div>

      <div className="card">
        <LoanHealthGrid loans={loans} />
      </div>

      <div className="card">
        <AlertsPanel alerts={alerts} />
      </div>

      <div className="card">
        <LoanList loans={loans} onSelectLoan={setSelectedLoan} />
      </div>

      {selectedLoan && (
        <div className="card">
          <LoanDetails loan={selectedLoan} />
        </div>
      )}

      <div className="card">
        <ReportPreview report={report} />
        <div style={{ marginTop: "16px" }}>
          <ExportButton report={report} />
        </div>
      </div>
    </div>
  );
};

export default App;


