let age: number = 10;
let price: number = 19.99;

let name: string = "Mike";
let greeting: string = `Hello, ${name}`

let isStudent: boolean = true;

let numbers: number[] = [1, 2, 3];
let fruits: string[] = ["apple", "banana", "orange"];

// tuple, typed array
// these are predefined lengths and types for each indices
let person: [string, number] = ["Mike", 40];

// Enums
// special classes that represent a group of constants
// They are either string or numeric enums
enum CardinalDirections {
    North = 1, // 0
    East, // 1
    South, // 2
    West // 3
}
let currentDirection = CardinalDirections.West;
console.log(currentDirection); // 4

enum StatusCodes {
    NotFound = 404,
    Success = 200,
    Accepted = 202,
    BadRequest = 400
}

// String enums, you have to initialize all of them
enum StringCardinalDirections {
    North = "North",
    East = "East",
    South = "South",
    West = "West"
}

// Any data type
let data: any = 42;
data = "Hello";
data = [1, 2, 3];


// Object Types
type Person = {
    name: string,
    age?: number,
    isStudent: boolean
};

const mike: Person = {
    name: "Mike",
    // age: 30, // optional property
    isStudent: true
};

// Extending Object Types
type Graduate = Person & {
    isGraduated: boolean;
};

const james: Graduate = {
    name: "James",
    isStudent: false,
    isGraduated: true
}



// Type Aliases and Interfaces
// These are both used to define custom data types
// They have some differences in their capabilities and use cases

// Type Aliases
// Used to create custom names for complex types
// Created using the type keyword
// Type aliases can represent various types, including primitive types, union types, intersection types, and more
type User = {
    id: number;
    name: string;
    email: string;
};

function getUserInfo(user: User): string {
    return `ID: ${user.id}, Name: ${user.name}, Email: ${user.email}`;
}

// Interfaces
// These define a contract that classes or objects must adhere to

interface UserInterface {
    id: number;
    name: string;
    email: string;
}

// Differences
// Extending / Implementing
// Interfaces support extending and implementing other interfaces, allowing you to create complex type hierarchies

interface PersonInterface {
    name: string;
}
interface AddressInterface {
    street: string;
}

interface ContactInterface extends PersonInterface, AddressInterface {
    email: string;
}

// Type aliases do not support this feature

// Compatibility
// Interfaces are open ended by dfault, meaning you can add properties to an interface even after it's defined
// Allows for gradual interface expansion
// Type aliases are not open-ende and cannot be extended after they are defined

// Intersection types
// Type aliases can represent intersection types using the & operator

type A = {x: number};
type B = {y: string};
type C = A & B; // intersection of types A and B

const double: C = {x: 1, y: 'example'};

// Preference
// Use interfaces when defining the shapes of objects or when creating contracts for classes to adhere to
// Use type aliases for creating complex, reusable types that may not necessarily represent objects or classes
