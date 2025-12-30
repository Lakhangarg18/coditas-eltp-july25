// function
// non parameterized, non returning function
// implicit undefined being returned
function greet() {
    console.log('hiii');
}

greet; // REFERENCE TO THE FUNCTION
greet();

function greetPerson(name) {
    const greeting = `hi ${name}`;
    console.log(greeting);
}

greetPerson('Rajendra'); // 
greetPerson(); // this ok -> hi undefined

function getGreeting(name) {
    const message = `Hii, ${name}`;

    const anotherMessage = 'Not hi!';

    return message;
    // RETURN STATEMENT STOPS THE EXECUTION OF THE FUNCTION

    return anotherMessage;
}

const greeting = getGreeting('Ayush');
console.log(greeting);

function findThirdPerson(listOfPeople) {
    return listOfPeople[2] || "no third person";
}

function getRiskAssessment(patientAge, isDiabetic) {
    if(patientAge < 40) return "No Risk";

    return isDiabetic ? "High Risk" : "Low Risk";
}

const add = function(n1, n2) {
    return n1 + n2;
};

add; // REFERENCE TO A FUNCTION
add(1, 2); // 3

// only one statement => omit the {} and the return statement
const subtract = (n1, n2) => n1 - n2;
// only one parameter => omit the ()
const subtractFive = n1 => n1 - 5;

subtract; // REFERENCE
subtract(); // NaN
subtract(7, 5); // 2

const multiplyBy10 = n1 => n1 * 10;

// args
const sumAll = (one = 1, two = 2, ...numbers) => {
    // code
}

sumAll();
