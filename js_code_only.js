class Loan {
  constructor(principal, annualRate, years) {
    this.principal = principal;
    this.annualRate = annualRate;
    this.years = years;
  }

  getMonthlyPayment() {
    let monthlyRate = this.annualRate / 100 / 12;
    let totalMonths = this.years * 12;
    return (this.principal * monthlyRate) /
           (1 - Math.pow(1 + monthlyRate, -totalMonths));
  }

  getTotalInterest() {
    return this.getMonthlyPayment() * this.years * 12 - this.principal;
  }

  getTotalAmount() {
    return this.getMonthlyPayment() * this.years * 12;
  }
}

let principal = parseFloat(prompt("Enter principal amount:"));
let annualRate = parseFloat(prompt("Enter annual interest rate (%):"));
let years = parseInt(prompt("Enter loan term (years):"));

if (
  isNaN(principal) || principal <= 0 ||
  isNaN(annualRate) || annualRate <= 0 ||
  isNaN(years) || years <= 0
) {
  console.log("Error: Please enter valid numeric values greater than 0.");
} else {
  let loan = new Loan(principal, annualRate, years);

  console.log("----- Loan Summary -----");
  console.log("Principal: $" + principal.toFixed(2));
  console.log("Interest Rate: " + annualRate + "%");
  console.log("Term: " + years + " years");
  console.log("------------------------");
  console.log("Monthly Payment: $" + loan.getMonthlyPayment().toFixed(2));
  console.log("Total Interest: $" + loan.getTotalInterest().toFixed(2));
  console.log("Total Amount Paid: $" + loan.getTotalAmount().toFixed(2));
  console.log("------------------------");
}
