  class Loan{
    constructor(principal, annualRate, years){
      this.principal = principal;
      this.annualRate = annualRate;
      this.years = years;
    } 

    getMonthlyPayment(){
      let monthlyRate = this.annualRate / 100/ 12;
      let totalMonths = this.years * 12;
      return (this.principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths));

    }

    getTotalInterest(){
      return this.getMonthlyPayment() * this.years * 12 - this.principal;
    }

    getTotalAmount(){
      return this.getMonthlyPayment() * this.years * 12;
    }

  }

    let principal = parseFloat(prompt("Enter your Principal: "));
    let annualRate = parseFloat(prompt("Enter the Annual Rate: "));
    let years = parseInt(prompt("Enter years to pay: "));

    if(
    isNaN(principal) || principal <= 0 ||
    isNaN(annualRate) || annualRate <= 0 ||
    isNaN(years) || years <= 0
  ){
      alert("Error: Please enter valid numeric values greater than 0.");
    }else{
      let loan = new Loan(principal, annualRate, years);
      console.log("-----LOAN CALCULTOR------");
      console.log("Principal: ₱ " + principal.toFixed(2));
      console.log("Annual Rate: " + annualRate + "%" );
      console.log("Years: " + years);

      console.log("--------------");
      console.log("Monthly Payment: ₱" + loan.getMonthlyPayment().toFixed(2));
      console.log("Total Interest: ₱" + loan.getTotalInterest().toFixed(2));
      console.log("Total Amount: ₱" + loan.getTotalAmount().toFixed(2));
    }
