function squareNumber(number){
    return number * number
}

const firstSquare = squareNumber(2);
console.log(`The square of 2 is ${firstSquare}`);

// you can also pass an Object as a parameter in the function
/*
 when the function changes the value of the object, that change is  visible outside the function
*/
function myFunction(myObject){
    myObject.make="Honda";
}

// define myCar object
const myCar = {
    make: "Toyota",
    model: "Acord",
    year: 1990,
}

console.log(myCar.make); // Toyota
// call the function
myFunction(myCar);
console.log(myCar.make); //Honda
