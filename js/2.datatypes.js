// number

const number = 10;
const negativeNumber = -10;
const decimalNumber = 10.5;

typeof number; // number

// string
// a-z,A-Z,0-9,!@#$%^&*()
// enclosed in quotes 
const singleQuotedString = 'this is a single quted string 123457890 !@#$%^&*()';
const doubleQuotedString = "this is a double quoted string";
const backTickedString = `this is a back ticked string`;

typeof backTickedString; // string

// boolean
const isHungry = false;
const isBored = true;

typeof isHungry; // boolean

// undefined
// NEVER EVER DO THIS
const brains = undefined;

typeof brains; // undefined

// null (pseudo-datatype)
// NEVER EVER DO THIS
const girlfriend = null;

typeof girlfriend; // object


// collection datatypes

// array
// heterogenous, elements are separated by , and
// enclosed in []
const numbers = [1, 2, 3 ,4 ,5];

// STUPID ARRAY
const personArr = [
    "Aniruddha",
    27,
    false,
    undefined,
    null,
    [1, 2, 3, 4],
    {
        city: "Pune",
        country: "India"
    }
];

typeof person; // object

// objects
const person = {
    name: "undefined",
    age: 27,
    isHungry: true,
    brain: undefined,
    girlfriend: null,
    friends: ["A", "B", "C"],
    address: {
        city: "Pune",
        country: "India"
    }
}

typeof person; // object

// function
function greet() {
    console.log('hiiiii');
}

typeof greet; // function