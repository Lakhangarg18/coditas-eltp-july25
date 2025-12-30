const numbers = [10, 20, 30, 40, 50];

// properties
// length
numbers.length; // 5

// access elements
numbers[0]; // 10
numbers[6]; // undefined
numbers[-1]; // undefined

// modifying elements
numbers[0] = 0; 
// [0, 20, 30, 40, 50];

numbers[100] = 50;
// [0, 20, 30, 40, 50, empty x 95, 100];
// sparse elements/matrix/array

numbers['a'] = '1'; // VALID -> NOT CONSIDERED IN LENGTH
numbers[-1] = 0; // VALID -> NOT CONSIDERED IN LENGTH

// methods
// filter, map, reduce, find, some ..... after functions
const nums = [1, 2, 3, 4, 5];
// map
nums.map((element, index, arr) => {
    return element * index;
});

nums.filter((element, index, arr) => {
    return element % 2 === 0;
});

nums.find((elem, index, arr) => elem === 5); // undefined if no match

nums.some(elem => elem % 2 === 0); // T
nums.every(elem => elem % 2 === 0); // F

nums.reduce((sum, currentElem) => sum + currentElem, 0); // 15
// consider numbers to be = [10, 20, 30, 40, 50];
// push
numbers.push(60); // -> returns the new length of array => 6
// [10, 20, 30, 40, 50, 60];

// unshift
numbers.unshift(0); // -> returns the new length of array => 7
// [0, 10, 20, 30, 40, 50, 60];

// splice
// starting index
// number of elements to delete
// elements to add
numbers.splice(3, 0, 25);
// [0, 10, 20, 25, 30, 40, 50, 60];
numbers.splice(4, 0, 26, 27, 28);
// [0, 10, 20, 25, 26, 27, 28, 30, 40, 50, 60];

// pop
numbers.pop(); // -> 60
// [0, 10, 20, 25, 26, 27, 28, 30, 40, 50];

// shift
numbers.shift(); // -> 0
// [10, 20, 25, 26, 27, 28, 30, 40, 50];

numbers.splice(2, 4);
// [10, 20, 30, 40, 50];

numbers.splice(2, 1, 35);

// slice
const rajendrasFriends = [
    "prateek",
    "sammy",
    "shreya"
];

// the REFERENCE of rajendrasFriends is copied in nandinisFriends.
const nandinisFriends = rajendrasFriends;
nandinisFriends.push("lakhan");

// slice creates a NEW array.
// SHALLOW COPY
const tejasFriends = rajendrasFriends.slice();
tejasFriends.push("aditya");

const shashanksFriends = [
    { name: "Sayali", number: 12345789 },
    { name: "Eshwari", number: 987654321 },
];


const sonamsFriends = shashanksFriends.slice();
// [ref to shashankfriends[0], ref to shashankfriend[1]]
sonamsFriends.push({ name: "Jayanti", number: 456790 });
sonamsFriends[0].name = 'qwrt';
sonamsFriends[0] = undefined;

// destructuring
const computer = ["Lenovo", "16GB", "i7", "abcd"]
// const make = computer[0];
// const ram = computer[1];
// const processor = computer[2];

const [make, ram, processor] = computer;
const { 1: rammm, 0: company1 } = computer; // ARRAYS ARE ACTUALLY OBJECTS
const [,,processor1] = computer;
// ... (rest) creates a SHALLOW COPY
const [company, ...asdklj] =computer;

// spread operator SHALLOW COPY
const computerClone = [...computer];

const primes = [2, 3, 5];
primes.push(7);

const arr = [function () {
    console.log('some function')
}]
