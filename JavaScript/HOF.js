function order(callprepare, callserve) {
    console.log("1.Order Food");
    callprepare();
    callserve();
}
function prepare() {
    console.log("2.preparation started");
}
function servecustomer() {
    console.log("3.Enjoy your food");
}

order(prepare, servecustomer);

function greet(name) {
    console.log(`Hello, ${name}!`);
}
function processUser(name, callback) {
    callback(name);
}
processUser("Alice",greet);

const num = [1,2,3,4,5];

const doubled = num.map(n => n *2);
const filtered = doubled.filter(n=>n > 2);
const total = filtered.reduce((sum, n) => sum +n,0);
console.log("doubled:",doubled);
console.log("filtered:",filtered);
console.log("Total:",total);