const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");
const PDFDocument = require("pdfkit");

const PROJECT_ROOT = process.cwd();
const AUDIT_DIR = path.join(PROJECT_ROOT, "audit");
const AUDIT_LOG_PATH = path.join(AUDIT_DIR, "audit-log.json");

function ensureAuditDir() {
  if (!fs.existsSync(AUDIT_DIR)) {
    fs.mkdirSync(AUDIT_DIR, { recursive: true });
  }
}

function logAuditEvent(event) {
  ensureAuditDir();

  let events = [];
  if (fs.existsSync(AUDIT_LOG_PATH)) {
    events = JSON.parse(fs.readFileSync(AUDIT_LOG_PATH, "utf-8"));
  }

  events.push(event);
  fs.writeFileSync(AUDIT_LOG_PATH, JSON.stringify(events, null, 2));
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, "electron.preload.js"),
      contextIsolation: true
    }
  });

  win.loadURL("http://localhost:5173");
}

ipcMain.handle("export-pdf", async (_event, report) => {
  try {
    console.log("📄 Starting PDF export...");

    const outputPath = path.join(
      PROJECT_ROOT,
      `GreenLoan_Report_${Date.now()}.pdf`
    );

    console.log("📁 Output path:", outputPath);

    const doc = new PDFDocument({ margin: 40 });
    const stream = fs.createWriteStream(outputPath);

    doc.pipe(stream);

    doc.fontSize(18).text("GreenLoan Compass – ESG Portfolio Report");
    doc.moveDown();

    doc.fontSize(12).text("ESG Summary");
    doc.moveDown(0.5);

    doc.text(`Total Loans: ${report.esgSummary.totalLoans}`);
    doc.text(`Green Loans: ${report.esgSummary.greenLoans}`);
    doc.text(`Transition Loans: ${report.esgSummary.transitionLoans}`);
    doc.text(`Non-Green Loans: ${report.esgSummary.nonGreenLoans}`);
    doc.text(`Green Exposure: ${report.esgSummary.greenExposurePct}%`);

    doc.moveDown();
    doc.fontSize(12).text("Loan Register");
    doc.moveDown(0.5);

    report.loanRegister.forEach((loan) => {
      doc.text(
        `${loan.loanId} | ${loan.borrower} | ${loan.loanType} | ₹${loan.principalCr.toFixed(
          2
        )} Cr | ${loan.esgCategory} | ${loan.loanHealth}`
      );
    });

    doc.end();

    await new Promise((resolve, reject) => {
      stream.on("finish", resolve);
      stream.on("error", reject);
    });

    logAuditEvent({
      timestamp: new Date().toISOString(),
      user: "demo.user",
      action: "EXPORT_PDF"
    });

    console.log("✅ PDF export completed");

    return outputPath;
  } catch (err) {
    console.error("❌ PDF export failed:", err);
    throw err;
  }
});

app.whenReady().then(createWindow);


