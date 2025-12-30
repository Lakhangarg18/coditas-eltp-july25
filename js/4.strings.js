const greeting = "hellooooo";
const name = "Shashank";

// + old way
let fullGreeting = greeting + " " + name;
// hellooooo Shashank

// es6+ way - template literals
fullGreeting = `${greeting} ${name}`;

//            01234
let word = "chair";

// access characters
word[0]; // c
word[2]; // a
word[-1]; // undefined
word[100]; // undefined

// modify characters
word[0] = '';

word = 'nose'
word[0] = 'p'; // does NOT work - strings are immutable

// property
word.length; // 4

// methods
const sentence = "I did not understand prototypes!";

// includes
sentence.includes("not"); // true
sentence.includes("ton"); // false

// indexOf
sentence.indexOf("not"); // 6
sentence.indexOf("ton"); // -1

// replace
word.replace('n', 'p'); // "returns" a new string => 'pose'
// word is still 'nose'

word = word.replace('n', 'p');
// word is now 'pose'

// split
const csv = "sakshi|sayyami|shreelatha";
const names = csv.split("|");
// ["sakshi", "sayyami", "shreelatha"]

// trim
const userInput = "       abcd pqrs      ";
userInput.trim(); // "abcd pqrs"

