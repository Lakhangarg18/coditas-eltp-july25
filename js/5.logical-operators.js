// AND = &&
true  && true // T
true  && false // F
false && true // F
false && false // F

// OR = ||
true  || true // T
true  || false // T
false || true // T
false || false // F

// NOT = !
!true; // F
!false; // T

// truthy and falsy
// 0, "", undefined, null, NaN, false => falsy

0 || true && false && (true || "abcd") || true && false;

"abcd" || false && ("hjg" || false && true) && false || "qwertyuio" && 1
"abcd" || false && ("hjg" || false) && false || "qwertyuio" && 1
"abcd" || false && "hjg" && false || "qwertyuio" && 1
"abcd" || false && false || "qwertyuio" && 1
"abcd" || false || "qwertyuio" && 1
"abcd" || false ||  1
"abcd" ||  1
"abcd"

const value = false;

// || => 1st truthy value
const name = value || "abcd"; // abcd
// || => last falsy value
0 || NaN; 

// && => 1st falsy value
"" && 5
// && => last truthy value
12345 && "avcd" && -10
