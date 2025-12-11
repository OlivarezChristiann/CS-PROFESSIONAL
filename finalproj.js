class Loan{
  constructor(principal, annualRate, years){
    this.principal = principal;
    this.annualRate = annualRate;
    this.years = years;
  }

getMonthlyPayment() {
  let monthlyRate = this.annualRate / 100 / 12;
  let totalMonths = this.years * 12;
  let raw = (this.principal * monthlyRate) /
            (1 - Math.pow(1 + monthlyRate, -totalMonths));
  return parseFloat(raw.toFixed(2)); // <--- rounded early
}

getTotalInterest() {
  return parseFloat((this.getMonthlyPayment() * this.years * 12 - this.principal).toFixed(2));
}

getTotalAmount() {
  return parseFloat((this.getMonthlyPayment() * this.years * 12).toFixed(2));
 }
}


let principal = parseFloat(prompt("Enter your Prinicipal: "));
let annualRate = parseFloat(prompt("Enter your Annual Rate (%): "));
let years = parseInt(prompt("Enter your years to pay: "));


if(
  isNaN(principal) || principal <= 0 ||
    isNaN(annualRate) || annualRate <= 0 ||
      isNaN(years) || years <= 0 
){
  console.log("Erorr: Please Enter a Valid Number that is Greater Than 0");
}else{
  let loan = new Loan(principal, annualRate, years);

  console.log("------Loan Summary-------")
  console.log("Principal: ₱" + principal.toFixed(2));
  console.log("Annual Rate: " + annualRate + "%");
  console.log("Years: " + years);
  
  console.log("-----------------------")
  console.log("Monthly Payment: ₱" + loan.getMonthlyPayment());
  console.log("Total Interest: ₱" + loan.getTotalInterest());
  console.log("Total Amount: ₱" + loan.getTotalAmount());
}


