let score = 66

console.log(typeof score);

score = "33abc";
score = Number(score)
console.log(typeof score);  // gives Number but its not a number

console.log(score); // lets see , output => NaN

// JS convert its type to Number but result is NaN.

score = null
score = Number(score)
console.log(score); // output is 0

score = undefined
score = Number(score)
console.log(typeof score, score); // type => number, value => NaN.

// 1 => true, 0 => false
// "" => false, "abc" => true


// ------------------- Operations ---------------------

let val = 3
let negVal = -val
console.log(negVal);

let str = "hello";
let str2 = " world";

str3 = str + str2;

console.log(str3); // string1 and 2 get added
 
console.log("abc"+3+2); // output => abc32 -> string

console.log(1+4+"5"); // output => 55 -> string

console.log(+true); // output => 1 -> number

console.log(+"") // output => 0 -> number

console.log(3*"hi","hi"*2); // multiplication not allowed => NaN


// -------------- Comparisons ------------------

console.log("0" >= 0); // true "0" -> 0 , 0 >= 0 true

console.log(null>0)  // false
console.log(null==0) // false

console.log(null>=0) // true because comparison operators >,<,>=,<= work differently than ==
                    //  it convert null to number (0) then compares, where as == keeps it as null
                    // null == 0 is false where as 0 > 0 false and 0 >= 0 true.


// undefined gives all false..
console.log(undefined > 0)
console.log(undefined>=0)
console.log(undefined == 0)


