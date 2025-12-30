
const counter = () => {
    let count = 0;

    return () => {
        return count += 1;
    }
}

const fn = counter(); // REFERENCE
fn(); // 1
fn(); // 2

// factory pattern
const loanCalculatorFactory = r => [(p, n) => p * n * r / 100, newRate => r = newRate]

const [carLoanEmiCalc, updateCarLoanRate] = loanCalculatorFactory(8);
const homeLoanEmiCalc = loanCalculatorFactory(9);
const personalLoanEmiCalc = loanCalculatorFactory(10);


carLoanEmiCalc(10000, 12); // 8
updateCarLoanRate(8.5);
carLoanEmiCalc(10000, 12); // 8.5

let add = (n1, n2) => n1 + n2;
let subtract = (n1, n2) => n1 - n2;
let multiply = (n1, n2) => n1 * n2;
let divide = (n1, n2) => n1 / n2;

const log = (callback) => {
    return (...args) => {
        console.log('execution started');
        const result = callback(...args);
        console.log('execution ended');
        return result;
    }
}

add = log(add);
subtract = log(subtract);
multiply = log(multiply);
divide = log(divide);

add(1, 2); // 3
subtract(4, 2);

// HW -> complete this!
const queryExtractor = (callback) => {
    return (url) => {
        // logic to extract my query
        // url.split("?")[1].split("&").map(str => {});
        const queryObj = { name: 10, age: 20 };
        callback(queryObj);
    }
}

let getUsers = (query) => {
    // does something
}

getUsers = queryExtractor(getUsers);

getUsers("https://example.com?name=abcd&age=20");

const star = (noOfStars) => {
    return (callback) => {
        return (...args) => {
            console.log("*".repeat(noOfStars));
            const result = callback(...args);
            console.log("*".repeat(noOfStars));
            return result;
        }
    }
}