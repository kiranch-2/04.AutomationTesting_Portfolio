/*
The private modifier restricts access to a property or method within the same class.

It cannot be accessed directly from outside the class.

It is also not directly accessible inside child classes.
*/

class BankAccount {
    private balance: number;

    constructor(balance: number) {
        this.balance = balance;
    }

    displayBalance(): void {
        console.log("Balance:", this.balance);
    }
}

let account1 = new BankAccount(5000);

account1.displayBalance();

// console.log(account1.balance);