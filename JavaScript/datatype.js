//primitive
//number
//dynamically typed programming language

let a =10;
console.log(typeof a,a); // number

let b = "Hello";
console.log(typeof b,b); // string


//Strin - "" or ' ' or ` `
let str="str";
console.log(typeof str,str); // string

//ES6 String literals
let str1=`Karthik`;
console.log(`My name is ${str1}`); // My name is Karthik)

//boolean
let isValdid = true;
console.log(typeof isValdid,isValdid); // boolean

//undefined
let user;
console.log(typeof user,user); // undefined

//null
let data = null;
console.log(typeof data,data); // object

let z=10/0;
console.log(z); // Infinity

//bigint
let bigInt = 1234567890123456789012345678901234567890n;
console.log(typeof bigInt,bigInt); // bigint

//NaN
let x = "abc" / 10;
console.log(x); // NaN

//symbol
let m = Symbol("user");
console.log(typeof m,m); // symbol

//Array
let arr = [1,2,3,4,5];
console.log(arr,arr[1]); // object

//Object
let obj = {name:"Karthik",age:30};
console.log(typeof obj,obj); // object
console.log(obj.name); // Karthik
console.log(obj.age); // 30
console.log(Object.keys[obj]); // [ 'name', 'age' ]
console.log(obj);

//function
function add() {
    c = 3+3;
    console.log(typeof c,c); // 6
}
add();