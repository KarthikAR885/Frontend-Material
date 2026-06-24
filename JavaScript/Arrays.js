let arr =[102,"ravi",8.9,true]
console.log(arr[0]);
console.log(arr);

//Array Constructor
let arr1 = new Array(102,"ravi",8.9,true)
console.log(arr1[0]);
console.log(arr1);

//Add element in array
arr.push("javascript"); // end
arr.unshift("html"); // start
console.log(arr);

//removing element from array
arr.pop(); // end
arr.shift(); // start
console.log(arr);

//splice method
let nums = [1,2,3,4,5]
//nums.splice(startIndex, deleteCount, item1, item2, ...)
nums.splice(1,2)
console.log(nums);
//nums.splice(start index, deleteCount, item1, item2, ...
nums.splice(2,0,300)
console.log(nums);

let a = [1,2,3,4];
let sum = a.reduce((sum,num) => sum+num,0);
console.log(sum);

let arr3 = arr.concat(arr1);
console.log(arr3);

let words = ["Hello","World"];
let sentence = words.join(" - ");
console.log(sentence);
