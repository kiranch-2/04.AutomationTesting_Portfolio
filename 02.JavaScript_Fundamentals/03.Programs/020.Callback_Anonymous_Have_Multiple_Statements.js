function calculate(a, b, callback) {
    let result = a + b;

    callback(result);
}

calculate(10, 20, function(value) {

    console.log("Calculation completed");

    let double = value * 2;

    console.log("Original result:", value);

    console.log("Double result:", double);

});