// there can be anonymous functions, 
const square = function(number) {
    return number * number;
}
// console.log(square(4)); //16

// the function can have a name
const myFactorial = function fac(n) { //fac allows the function to refer to itself
    // use the ternary operator ? :
    return n < 2 ? 1 : n * fac(n-1);
}

// console.log(fac(4)); // ReferenceError: fac is not defined
console.log(myFactorial(4));