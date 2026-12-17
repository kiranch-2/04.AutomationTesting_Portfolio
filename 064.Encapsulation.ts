//Encapsulation is the process of combining data and methods
//  into a single unit (class) and restricting direct access to the internal data.
/*
A bank account contains a balance.
We should not allow anyone to directly modify the balance.

Instead, we provide controlled methods such as:
- deposit()
- withdraw()
- getBalance()
These methods control how the balance is modified or accessed.
IMPORTANT: 
In TypeScript, we commonly achieve encapsulation using private properties and public methods.

*/
class BankAccount {
    private balance: number;

    constructor(balance: number) {
        this.balance = balance;
    }

    deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log("Amount deposited:", amount);
        }
        else {
            console.log("Invalid deposit amount");
        }
    }

    withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Invalid withdrawal amount");
        }
        else if (amount > this.balance) {
            console.log("Insufficient balance");
        }
        else {
            this.balance -= amount;
            console.log("Amount withdrawn:", amount);
        }
    }

    getBalance(): number {
        return this.balance;
    }
}

let account1 = new BankAccount(5000);

account1.deposit(2000);

account1.withdraw(1000);

console.log("Current Balance:", account1.getBalance());