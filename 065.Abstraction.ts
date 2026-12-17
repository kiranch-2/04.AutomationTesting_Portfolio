//Abstraction means hiding unnecessary implementation details and
//  showing only the essential features to the user.
/*
Real-Life Example: ATM Machine
When we use an ATM machine, we perform different operations:
- Withdraw money.
- Check balance.
- Deposit money.
We don't need to understand the internal working of the ATM.
*/
/*
How Do We Achieve Abstraction in TypeScript?
We commonly achieve abstraction using:
1. Abstract Classes
2. Interfaces
*/
//An abstract class is a class that is designed to be inherited by other classes.
abstract class Payment {

    //This is an abstract method.
    //It only defines what the method should do, but it does not provide the implementation.
    //The child class must provide the implementation.
    abstract makePayment(amount: number): void;

    displayMessage(): void {
        console.log("Processing payment...");
    }
}

class CreditCardPayment extends Payment {
    /*
    CreditCardPayment inherits the Payment class.
    Therefore, it must implement the abstract makePayment() method.
    */
    makePayment(amount: number): void {
        console.log("Paid using Credit Card:", amount);
    }
}

//let p = new Payment();
//p.displayMessage();

let payment1 = new CreditCardPayment();

payment1.displayMessage();

payment1.makePayment(5000);