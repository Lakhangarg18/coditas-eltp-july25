const num1 = 10;
const num2 = 2;

// addition
num1 + num2; // 12
const addition = num1 + num2;

// subtraction
const difference = num1 - num2;

// multiplication 
const product = num1 * num2;

// division
const quotient = num1 / num2;
// 5
10 / 3 // 3.3333

// modulus / remainder
const remainder = num1 % num2; 

// power
const power = num1 ** num2;
// 100

// shortcuts
let count = 0;
// count = count + 1;
count += 1;
count -= 1;
count /= 1;
count *= 1;
count **= 1;
count %= 1;

// parseInt
parseInt(4.5); // 4
parseInt(5.9); // 5
parseInt("12.66"); // 12
parseInt("asfghjk"); // NaN
parseInt("jgj;k7689"); 
parseInt("undefined"); // NaN
parseInt("1238asdgbn"); // 1238

parseFloat(4.5); // 4.5
parseFloat(5.9); // 5.9
parseFloat("12.66"); // 12.66
parseFloat("asfghjk"); // NaN
parseFloat("jgj;k7689"); // NaN
parseFloat("undefined"); // NaN
parseFloat("1238asdgbn"); // 1238

Math.floor(3.9); // 3
Math.floor(3.2); // 3

Math.ceil(3.9); // 4
Math.ceil(3.2); // 4

Math.round(3.9); // 4
Math.round(3.2); // 3

Math.random(); // 0 - 1


Math.round((Math.random() * 5) + 10)
Math.ceil((Math.random() * 5) + 10)
Math.floor((Math.random() * 5) + 10)
// 0.01 = 0.05 = 10.05 = 10
// 0.1 = 0.5 = 10.5 = 11
// 0.5 = 2.5 = 12.5 = 13
// 0.9 = 4.5 = 14.5 = 15

const number = 10.55;
number.toFixed(1); // '10.6'
number.toString(); // '10.55' 


parseFloat((Math.random() * 5 + 25).toFixed(3)) + 5;
// 0.01 = 0.05456 = 25.05456 = '25.054' = 25.054 = 30.054
// 0.1 = 0.5678 = 25.5678 = '25.567' = 25.567 = 30.567
// 0.5 = 2.51298 = 27.51298 = '27.512' = 27.512 = 32.512
// 0.9 = 4.59893 = 29.59893 = '29.598' = 29.598 = 34.598\