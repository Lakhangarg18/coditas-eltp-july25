

// ==

1 == 1; // T
1 == 2; // F
1 == 0; // F
1 == true; // T
5 == true; // F
5 == "5"; // T
5 == null; // F
0 == null; // F
undefined == null; // T
undefined == 0; // F
0 == []; // T
undefined == []; // F
null == []; // F

// !=
1 != 1; // F
1 != 2; // T
1 != 0; // T
1 != true; // F
5 != true; // T
5 != "5"; // F
5 != null; // T
0 != null; // T
undefined != null; // F
undefined != 0; // T
0 != []; // F
undefined != []; // T
null != []; // T

// >
0 > 1; // F
0 > true; // F
true > 0; // T
200 > "a"; // F
200 > NaN; // F
NaN > 200; // F
"5" > 4; // T
"5" > "4"; // T
"123abcd" > 4; // F 
4 > "123abcd"; // F
"abcd" > "pqrs"; // F
"pqrs" > "abcd"; // F

// <
0 < 1; // T
0 < true; // T
true < 0; // F
200 < "a"; // T
200 < NaN; // T
NaN < 200; // T
"5" < 4; // F
"5" < "4"; // F
"123abcd" < 4; // T 
4 < "123abcd"; // T
"abcd" < "pqrs"; // T
"pqrs" < "abcd"; // F

// BEST PRACTICE
// ===
// !==

"5" === "5"; // T
"5" === 5; // F

"5" !== "5"; // F
"5" !== 5; // T


 1 == "a"; // F
 1 == "1"; // T
 1 === "1"; // F
 1 == false; // F
 1 === true; // F
 true === undefined; // F
 false === undefined; // F
 false === null; // F
 false == "false"; // F
 false == []; // T
 false === []; // F
 0 == []; // T
 false == undefined; // F
 false == {}; // F

//  REFERENCE COMPARISONS 
 {} == []; // error -> false
 [] == []; // F
 {} == {}; // F
 [] === []; // F
 {} === {}; // F

