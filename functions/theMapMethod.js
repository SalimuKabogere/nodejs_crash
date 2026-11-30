// .map() accepts a callback and applies that function to each element of the array, then return a new array
const numbers = [1,2,3,4,5];

const squareNumbers = numbers.map(square);
const cubeNumbers = numbers.map(cubes);

console.log(cubeNumbers);
console.log(squareNumbers);

function square(element) {
    return Math.pow(element, 2);
}

// cubed numbers
function cubes(element) {
    return Math.pow(element, 3);
}

const students = ["Salimu", "Sadick", "Alima"];
const upperCaseNames = students.map(uppperCase);
console.log(upperCaseNames);

function uppperCase(name){
    return name.toUpperCase();
}
