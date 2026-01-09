import { ipcMain } from "electron";
import { generatePDFReport } from "../backend/engines/PDFReportGenerator";
import { PortfolioReport } from "../backend/models/Report";

export const registerIpcHandlers = () => {
  ipcMain.handle(
    "generate-pdf-report",
    async (_event, report: PortfolioReport) => {
      const filePath = generatePDFReport(report);
      return filePath;
    }
  );
};
