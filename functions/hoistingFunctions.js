// function declarations are hoisted at the top

console.log(square(2));

function square(number){
    return Math.pow(number, 2);
}

// this runs with no error because of hoisting
// function square(number){
//     return Math.pow(number, 2);
// }
// console.log(square(2));

// But hoisting works only for function declarations, not function definition
// console.log(squareNumber(2)); //this throws an error because if hoisting, a ref error
// const squareNumber = function(figure){
//     return figure * figure;
// }
