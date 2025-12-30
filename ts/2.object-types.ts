// interface
interface IPerson {
    // ? makes the property optional
    age?: number;
    name: string;
}

// class
class Person {
    // age: number;
    // name: string;
    constructor(
        public name: string,
        public age?: number
    ) {
        // this.age = age;
        // this.name = name;
    }
}

type TPerson = {
    age?: number;
    name: string;
}

const person: IPerson = {
    age: 20,
    name: "asd"
}

// arrays
// array of elements 
// elements of type Person

//      USE THIS TYPE
const interns: Person[] = [
    { name: "A",  age: 20 },
    { name: "B" },
];

// DONT USE THIS TYPE
const students: Array<Person> = [];

