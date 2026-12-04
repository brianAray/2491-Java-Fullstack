class Person {
    // properties
    name: string;
    age: number;

    // Constructor
    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }

    // Method
    sayHello(){
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old`);
    }
}

const bob = new Person("Bob", 35);
console.log(bob.name);
bob.sayHello();