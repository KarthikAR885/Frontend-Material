console.log("program Started");
try{
let a = 10/b;
console.log(a);
}
catch(e) {
    console.log("Error occured and Handled",e.message);
}
finally{
    console.log("program ended");
}

//throw
let age = 17;
try {
   if(age < 18) {
    throw new Error("Age should be greater than 18, not eligible");
   }
}
catch(e) {
    console.log(e.message);
}
finally {
    console.log("Thank You");
}