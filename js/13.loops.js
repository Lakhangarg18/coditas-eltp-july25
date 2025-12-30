const sentence = "string";
const people = [
    { name: "Aniruddha", age: 27 },
    { name: "Rajendra", age: 30 }
];

const person = { name: "Nandini", age: 25 };

// traditional
for(let index = 0; index < sentence.length; index++) {
    const char = sentence[index];
    console.log(char);
}

for(let index = 0; index < people.length; index++) {
    const person = people[index];
    console.log(person);
}

const keys = Object.keys(person);
// ["name", "age"]
for(let index = 0; index < keys.length; index++) {
    const key = keys[index];
    const value = person[key];
    console.log(value);
}

// for in loop
for(const index in sentence) {
    // index => string
    const char = sentence[index];
    console.log(char);
}

for(const index in people) {
    const person = people[index];
    console.log(person);
}

for(const key in person) {
    const value = person[key];
    console.log(value);
}

// for of loop
for(const char of sentence) {
    console.log(char);
}

for(const person of people) {
    console.log(person);
}

const numbers = [10, 20, 30, 40, 50];

for(const number of numbers) {
    if(number > 30) break;

    console.log(number);
}

for(const number of numbers) {
    if(number < 30) continue;

    console.log(number);
}

const permit = (roles) => {
    return (callback) => {
        return (...args) => {
            if(args.role in roles) {
                return callback(...args);
            }
            return "Insufficient Permissions"
        }
    }
};