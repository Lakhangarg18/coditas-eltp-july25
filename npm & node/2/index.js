console.log('in index.js');
console.log(add(1, 2));
// import statements are run 1st!!!
console.log('after loading utils.js');
import {add, multiply} from './utils.js';

export const a = 10;