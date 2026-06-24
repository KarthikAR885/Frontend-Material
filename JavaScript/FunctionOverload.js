function add(){
    console.log(10+10);
}
function add(a){
    console.log(a+10);
}
function add(a,b) {
    console.log(a+b+10);
}

add();
add(20);
add(20,30);


//... Spread Operator
//... 0-n =1D[] 
function add(...numbers) {
    let sum =0;
    for(let num of numbers){
        sum=sum+num;
    }
    return sum;
}
console.log(add(10));
console.log(add(10,20));
console.log(add(10,20,30));
