"use strict"; // treat all js code as newer version

// null => standalone value ( empty )
// string => ""
// number => 1234
// bigint => very large number
// boolean => true/false
// undefined => value not assigned
// symbol => uniqueness

// object 

let s = null
console.log(typeof s); // null is an object 
console.log(typeof(undefined)); // undefined


const id = Symbol('123')
const anotherId = Symbol('123')

// both hold same value but are different.. Symbol used to add uniqueness
console.log(id==anotherId) // output => false


const bigNum = 12345834325839503285 // bts it uses bigInt
console.log(bigNum);

// non primitive datatypes :
// Arrays, functions, objects

const heros = ["IronMan","Thor","Captain America"]

let myFun = function(){
    console.log("Hello World")
}

let myObj = {

    name: "Palakdeep",
    age:21,
}

console.log(typeof myFun);

// remember!! return type of null is an object, ex. => let value = null ( is an object ).