// console.log(variable);

let variable = "Hello";

console.log(variable);

{
    const variable = "Hello 2";
    // variable = "Hello 3";
}

let age = 10;
let price = 10.99;

let name = "Mike";
let message = 'hello world';

let isStudent = true;

let undefinedvariable;

console.log(undefinedvariable);

let emptyValue = null;
console.log(emptyValue);

const person = {firstName: "Mike", lastName: "Jones"}

const numbers = [1, 2, 3, 4];
const mixedArray = [1, "2", false, {key: "Value"}]
console.log(mixedArray);


function sayHello(name){
    console.log(`Hello, ${name}!`)
}

sayHello("Greg");

// console.log(message2);

// closure

function outer(){
    const message2 = "Hello ";

    function inner(name){
        console.log(message2 + name);
    }

    return inner;
}

const greet = outer();
greet("Mike");

// anonymous functions

const add = function (a, b){
    return a + b;
}

console.log(add(3, 4));

// call back functions
// numbers.forEach(function (number) {
//     console.log(number);
// })

numbers.forEach(number => console.log(number));

// Arrow Function
const multiply = (a, b) => a * b;
const square = x => x * x;

// this keyword
/*
    The this keyword in JS is a special identifier that refers to the current object or context within which the code is executing. The value of this can change depending on how and where a function is called.

*/

console.log(this); // in a global context, this refers to the global object, which is window in browsers and global in Nodejs

function get(){
    console.log(this); // in a regular function (not an arrow function), this refers to the object that called the function .If called directly, it refers to the global object
}
get();

const person2 = {
    name: "John",
    greet: () => { // Arrow functions do not inherit the this binding
        console.log(`Hello, ${this.name}`)
    }
}

person2.greet();