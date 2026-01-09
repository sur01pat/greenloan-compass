import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { PortfolioReport } from "../models/Report";

export const generatePDFReport = (report: PortfolioReport): string => {
  const outputPath = path.join(
    process.cwd(),
    `GreenLoan_Report_${Date.now()}.pdf`
  );

  const doc = new PDFDocument({
    size: "A4",
    margin: 40
  });

  const stream = fs.createWriteStream(outputPath);
  doc.pipe(stream);

  // Title
  doc
    .fontSize(18)
    .text("GreenLoan Compass – ESG Portfolio Report", {
      align: "left"
    });

  doc.moveDown();

  // ESG Summary
  doc.fontSize(14).text("ESG Summary");
  doc.moveDown(0.5);

  doc
    .fontSize(11)
    .text(`Total Loans: ${report.esgSummary.totalLoans}`)
    .text(`Green Loans: ${report.esgSummary.greenLoans}`)
    .text(`Transition Loans: ${report.esgSummary.transitionLoans}`)
    .text(`Non-Green Loans: ${report.esgSummary.nonGreenLoans}`)
    .text(`Green Exposure: ${report.esgSummary.greenExposurePct}%`);

  doc.moveDown();

  // Loan Register
  doc.fontSize(14).text("Loan Register");
  doc.moveDown(0.5);

  report.loanRegister.forEach((loan) => {
    doc
      .fontSize(10)
      .text(
        `${loan.loanId} | ${loan.borrower} | ${loan.loanType} | ₹${loan.principalCr.toFixed(
          2
        )} Cr | ${loan.esgCategory} | ${loan.loanHealth}`
      );
  });

  doc.end();

  return outputPath;
};

