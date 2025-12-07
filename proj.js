
/* 
Itong class na "Loan" ay parang blueprint o container ng loan natin. 
Dito natin ilalagay yung input ng user para magamit sa ibang methods ng class, 
tulad ng ginawa naten na getMonthlyPayment(), getTotalInterest(), at getTotalAmount(). 

Sa constructor, sinasave natin ang values ng user sa:
- this.principal
- this.annualRate
- this.years

kung mapapansin niyo ren naka equal sya sa value ng ininput ni user.

Kaya pwede natin gamitin sa ibang methods ng Loan object.


*/

 class Loan {
    constructor(principal, annualRate, years) {
      this.principal = principal; //dito sinasave ung input na principal ni user
      this.annualRate = annualRate; //dito sinasave ung input na annualrate ni user
      this.years = years; //dito sinasave ung input na years to pay ni user
    }


/* Ito yung method (function) natin na kumukuha ng monthly payment ng umutang.
Sinasabi nito kung magkano ang babayaran ng borrower bawat buwan, gamit ang principal, interest rate, at loan term.
Sa madaling salita, ito yung fixed monthly payment na babayaran ng umutang, kasama na ang principal at interest.
*/
  getMonthlyPayment() {
    let monthlyRate = this.annualRate / 100 / 12; /*
                                                    Kinukuha yung monthly interest mula sa annual rate.
                                                    Example: 6% yearly → 0.005 monthly.

                                                    So bali ito ung percent ng interest rate monthly. hinahanap kse naten ung
                                                    monthly interest na binbayaran nten, hindi ung yearly, kaya ginamit naten 
                                                    ung fomula na'to. 
                                                  */

    let totalMonths = this.years * 12; /* 
                                          Dito naman is kung ilan buwan babayaran ni user ung utang na may interest. 
                                          need ito sa formula para ma-spread ang principal + interest sa tamang number of payments.
                                      */
  
    return (this.principal * monthlyRate) / 
           (1 - Math.pow(1 + monthlyRate, -totalMonths));  /*
                                                               ito naman ang nagcacalculate ng fixed monthly payment ng loan kasama na ang interest.
                                                              Ginagamit ang return para maibalik ang value sa program 
                                                              at magamit sa ibang calculations o sa output.

                                                              pero sa aten, nireturn naten sya para ipakita ung monthly na babayaran(output). AMORTIZATION FORMULA

                                                          */
  }



  getTotalInterest() {

  /*`
      Ito yung method na nagcacalculate kung magkano ang total interest na babayaran ng umutang.
      Kinukuha ang total na babayaran sa lahat ng buwan, tapos ibinabawas ang principal para makuha ang interest lang.
  */
    return this.getMonthlyPayment() * this.years * 12 - this.principal; 
/*
this.getMonthlyPayment()
Kinukuha ang fixed monthly payment ng loan (kasama na ang interest).

* this.years * 12
I-multiply sa number of months sa loan term para makuha ang total amount na babayaran sa buong loan period.

- this.principal
Binabawas ang original loan amount (principal) para makuha ang kabuuang interest na binayaran lang.
*/
  }


 

  getTotalAmount() {

     /*
      Ito naman ung method kung saan irereturn natin ung kabuaang babayaran naten kasama na ang interest.
  */

    return this.getMonthlyPayment() * this.years * 12;

    /*
this.getMonthlyPayment()
Kinukuha ang fixed monthly payment ng loan (kasama na ang interest).

* this.years * 12
I-multiply sa number of months sa loan term para makuha ang total amount na babayaran sa buong loan period.
    */
  }
}

// Input ni user
let principal = parseFloat(prompt("Enter principal amount:"));
let annualRate = parseFloat(prompt("Enter annual interest rate (%):"));
let years = parseInt(prompt("Enter loan term (years):"));

// Validation, kailangan number ang input ni user at greater than zero
if (
  isNaN(principal) || principal <= 0 ||
  isNaN(annualRate) || annualRate <= 0 ||
  isNaN(years) || years <= 0
) {
  console.log("Error: Please enter valid numeric values greater than 0."); //display kapag nde nameet ung input validation
} else {
  let loan = new Loan(principal, annualRate, years);
  /*
new Loan(...)
Gumagawa tayo ng bagong Loan object gamit ang class na Loan.
Pinapasa natin sa constructor ang principal, annualRate, at years na input ng user.

let loan = ...
Sinisave natin ang object sa variable na loan para magamit natin ang methods ng class tulad ng:
loan.getMonthlyPayment()
loan.getTotalInterest()
loan.getTotalAmount()
  */

  // Formatted output
  console.log("----- Loan Summary -----");
  console.log("Principal: $" + principal.toFixed(2));
  console.log("Interest Rate: " + annualRate + "%");
  console.log("Term: " + years + " years");
  console.log("------------------------");
  console.log("Monthly Payment: $" + loan.getMonthlyPayment().toFixed(2));
  console.log("Total Interest: $" + loan.getTotalInterest().toFixed(2));
  console.log("Total Amount Paid: $" + loan.getTotalAmount().toFixed(2));
  console.log("------------------------");

  /*
  Dito natin pinapakita sa console ang Loan Summary: principal, interest rate, term, monthly payment, total interest, at total amount. Ginagamit ang .toFixed(2) para malinaw ang decimal points at mas presentable ang output.

  ung toFixed(2) ang ibig sabihin lang non is 2 decimal places lang ang kukunin naten. Halimbawa 143.453 magiging 143.45 ung ididisplay.
  */
}
