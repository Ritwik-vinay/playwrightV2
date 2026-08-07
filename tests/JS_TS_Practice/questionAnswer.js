// Difference between let, const, and var. ->
// let is the keyword which can assign values values means it can be reassigned it can't be declared multiple times
//const: value can be constant it cannot be reassigned the values
//var least used for the playwright as the var can be declared multiple times and it can assign the value multi times
// Difference between Array and Object.
// Array : multiple values can be assigned(multiple data type) for the single variable name assigned 
//Object : key: value pair is assigng to a single variable name 
const val = ["name", 32, true];
console.log(val);

// When would you use an Object in Playwright?
//Object is used to store multiple user password name pair
// When would you use an Array in Playwright?
//for assigning multiple browser
// Why is const preferred in automation frameworks
//so that in framework the values should not be changed like browser values should remain constant 
//Questions 2nd set

const arr = [1, 2, 3];
arr.push(4);

console.log(arr);
const user = {
    name: "john"
};
user.name = "doe";
console.log(user.name);

let browser= "chromium";
browser="firefox";
console.log(browser);

const browser1="chromium";
//browser1="firefox";
console.log(browser1);



