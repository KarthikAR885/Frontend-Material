function greet() {
    console.log("Hello, World! from function declaration");
}
greet();

//Function Expression
let greet1=function() {
    console.log("Hello Everyone from function Expression");
}
greet1();

//Arrow Function
let greet2=()=> console.log("Hello Everyone from Arrow Function");
greet2();

//IIFE (Immediately Invoked Function Expression)(Anonymous Function)
(function() {
    console.log("Hello Everyone from IIFE");
})();

//
function add(){
    let sum = 2+3+5;
    console.log(sum);
}
add();

let add1=function(){
    let sum1 = 10+3+5;
    console.log(sum1);
}
add1();

const add3 = () => console.log(20+3+5);
add3();

(function(){
    console.log(30+3+5);
})();

const a=(b,c)=>console.log(b+c);
a(10,20);