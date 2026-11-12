// we can also define functions based on a specific condition

let myFunc;
if( num === 0 ){
    myFunc = function(myObject) {
        return myObject.make = "Toyota";
    }
}