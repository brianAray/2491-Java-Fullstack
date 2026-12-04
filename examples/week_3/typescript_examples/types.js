"use strict";
let age = 10;
let price = 19.99;
let name = "Mike";
let greeting = `Hello, ${name}`;
let isStudent = true;
let numbers = [1, 2, 3];
let fruits = ["apple", "banana", "orange"];
// tuple, typed array
// these are predefined lengths and types for each indices
let person = ["Mike", 40];
// Enums
// special classes that represent a group of constants
// They are either string or numeric enums
var CardinalDirections;
(function (CardinalDirections) {
    CardinalDirections[CardinalDirections["North"] = 1] = "North";
    CardinalDirections[CardinalDirections["East"] = 2] = "East";
    CardinalDirections[CardinalDirections["South"] = 3] = "South";
    CardinalDirections[CardinalDirections["West"] = 4] = "West"; // 3
})(CardinalDirections || (CardinalDirections = {}));
let currentDirection = CardinalDirections.West;
console.log(currentDirection); // 4
var StatusCodes;
(function (StatusCodes) {
    StatusCodes[StatusCodes["NotFound"] = 404] = "NotFound";
    StatusCodes[StatusCodes["Success"] = 200] = "Success";
    StatusCodes[StatusCodes["Accepted"] = 202] = "Accepted";
    StatusCodes[StatusCodes["BadRequest"] = 400] = "BadRequest";
})(StatusCodes || (StatusCodes = {}));
// String enums, you have to initialize all of them
var StringCardinalDirections;
(function (StringCardinalDirections) {
    StringCardinalDirections["North"] = "North";
    StringCardinalDirections["East"] = "East";
    StringCardinalDirections["South"] = "South";
    StringCardinalDirections["West"] = "West";
})(StringCardinalDirections || (StringCardinalDirections = {}));
