let fruits =["Apple","banana","Mango"];
for(let i of fruits) {
    console.log(fruits);
}

let std ={name:"John",age:22,grade:"A"};
for(let i in std) {
    console.log(i + " is " + std[i]);
}

let num = [1,2,3,4,5];
num.forEach(n => {
    console.log(`Square of ${n} = ${n * n}`);
})