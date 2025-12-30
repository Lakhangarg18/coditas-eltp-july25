// GLOBAL SCOPE
console.log(a); // undefined
var a = 5;

// TDZ = Temporal Dead Zone
// SCRIPT SCOPE (TDZ)
console.log(b); // ERROR
let b = 5;

// SCRIPT SCOPE (TDZ)
console.log(c); // ERROR
const c = 5;

function doNothing() {
    // LOCALLY SCOPED
    var p = 5;
    let q = 6;
    const r = 7;

    console.log(p);
}

doNothing();
console.log(p); // ERROR
console.log(q); // ERROR
console.log(r); // ERROR

for(var count = 0; count < 3; count++) {
    setTimeout(() => {
        console.log(count);
    }, 1000);
}

for(let count = 0; count < 3; count++) {
    setTimeout(() => {
        console.log(count);
    }, 1000);
}