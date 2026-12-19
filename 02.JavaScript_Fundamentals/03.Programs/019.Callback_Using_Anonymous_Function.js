/*
An Anonymous Function is a function without a name.
Instead of creating a separate named function, 
we can write the function directly where we pass it.
*/
function calculate(a, b, callback) {
    let result = a + b;

    callback(result);
}
//Important How anonymous function is written here
calculate(10, 20, function(value)
                 {
                    console.log(value);
                 }
         );

calculate(10, 20, function(value) {
    console.log(value);
});