const loans = require("../assets/sample-data/loans.json");

let valid = true;

loans.forEach((loan) => {
  if (typeof loan.principalAmount !== "number") {
    console.error(
      `❌ Loan ${loan.loanId} missing principalAmount`
    );
    valid = false;
  }
});

if (valid) {
  console.log("✅ Loan data validated successfully");
  process.exit(0);
} else {
  process.exit(1);
}
