// type inference
// number will be identified as type number
// because - it is assigned a 'number'
let number = 5;

// CANNOT infer what the datatype is here.
// string is of datatype 'any'.
// DO NOT USE ANY EVER!
let string;

string = 'abcd';
string = 5;
string.toString();

let personName: string;

personName = 'abcd';
// NOT POSSIBLE
// personName = 5;

let age: unknown;
// age = 'ten';
age = 5;

// type narrowing
if(typeof age === 'string') {
    age.charCodeAt(1);
}

function add(n1: unknown): void {
    if(typeof n1 === 'string') {
        n1.trim();
    }
}

add(5);

const numbers = [];
let greet: (n1: number) => number;

greet = () => {
    return 5;
}
const a = greet(1);

