// NOT DESTRUCTURING => importing NAMED EXPORTS
// import { add, multiply } from "./utils.js";
// importing DEFAULT EXPORTS
// import utils from "./utils.js";

import whatever, { add, ten as tenu } from "./utils.js";

const result = add(1, 2)
console.log(result);

const product = multiply(4, 6);
console.log(product);