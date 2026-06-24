function add() {
    let c = 10 + 10;
    console.log(c);
}
add();

function square(){
    let num =2;
    console.log(num*num);
}
square();

function AreaAndPerimerterCircle() {
    let radius=5;
    let perimeter = 2 *Math.PI*radius;
    let area = Math.PI*radius*radius;
    console.log("Perimeter of Circle: " + perimeter);
    console.log("Area of Circle: " + area);
}
AreaAndPerimerterCircle();

function SimpleInterest() {
    let p =10000;
    let r=2;
    let t =3;
    let si=(p*t*r)/100;
    console.log("Simple Interest: " + si);
}
SimpleInterest();

//w/0 i/p and without op
function square1(){
    let num =10;
    let res = num*num;
    console.log(res);
}
square1(4);

//with i/p and without o/p
function square2(num) {
    let res = num*num;
    console.log(res);
}
square2(2);

//with i/p and with o/p
function square3(){
    let num=6;
    return num*num;
}
console.log(square2());

//with i/p and o/p
function square4(num) {
    return num*num;
}
let res = square4(3);
console.log("The square of number is ${res}");
