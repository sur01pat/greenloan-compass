import { PortfolioReport } from "../../../backend/models/Report";

interface Props {
  report: PortfolioReport;
}

const ExportButton = ({ report }: Props) => {
  const exportPDF = async () => {
    try {
      // @ts-ignore
      const filePath = await window.electronAPI.exportPDF(report);
      alert(`PDF generated successfully:\n${filePath}`);
    } catch (err) {
      console.error("Renderer PDF error:", err);
      alert("PDF export failed. Check terminal logs.");
    }
  };

  return (
    <button onClick={exportPDF} style={{ marginTop: "16px" }}>
      Export ESG Report (PDF)
    </button>
  );
};

export default ExportButton;


