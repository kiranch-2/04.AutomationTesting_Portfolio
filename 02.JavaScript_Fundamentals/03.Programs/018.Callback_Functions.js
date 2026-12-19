//A Callback is a function passed as an argument to another function.
function calculate(a, b, callback) {
    let result = a + b;

    callback(result);
}

function display(value) {
    console.log(value);
}

calculate(10, 20, display);