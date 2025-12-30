console.log('running math');
export const add = (n1, n2) => n1 + n2;
export const multiply = (n1, n2) => n1 * n2;

import('./index.js').then(module => {
    console.log(module.a);
})
console.log('running math done');