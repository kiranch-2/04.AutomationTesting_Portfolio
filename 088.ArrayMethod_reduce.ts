/*
The reduce() method processes all array elements and combines them into a single accumulated result.

It is commonly used for:
- Calculating the sum.
- Calculating the total price.
- Finding averages.
- Counting occurrences.
- Combining array values.
*/
/*
There are two important parameters:
- sum – accumulator that stores the accumulated result.
- num – current element of the array.
*/

let numbers: number[] = [10, 20, 30, 40];

let total = numbers.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);


let prices: number[] = [100, 200, 300, 400];

let total1 = prices.reduce((sum, price) => {
    return sum + price;
}, 0);

console.log("Total Price:", total1);