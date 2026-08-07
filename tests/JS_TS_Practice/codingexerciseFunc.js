//Print o/p as Hello Rahul
const greet = (name) => `Hello ${name}`;
console.log(greet("Rahul"));

//Returning the sum
const sum = (a, b) => a + b;

console.log("Sum of 10+20 = ", sum(10, 20));

//Returning the multiplication
const multiplication = (a, b) => `Multiplication of ${a} & ${b} is ${a * b}`

console.log(multiplication(10, 2));
console.log(multiplication(5, 2));

//Arrow function to get the browser
const browser=(browserName)=>`Running the test on  ${browserName}`

console.log(browser("chrome"));

//Create a login function with username and function
const login= (username, password)=> {
    const user= username;
    const pass= password;
    return `logging with ${user} ${pass}`
}
console.log(login("admin","admin123"));

//Difference between parameter and argument.
//-> Found inside the function Signature and argument : found inside the function call statement
//=>Variaeble listed in the function definition and Real values sent to the function during invocation
// Difference between function declaration and arrow function.
//->Function declaration: fully hoisted , dynamic, Traditional statement
//=> Arrow functionL Not hoisted ,Lexical, concise expression using =>(arrow Operator)
// Why does Playwright use arrow functions?
//=> Arrow function is used to simplify , write cleaner , more concise asyncronous test code
// What is the purpose of return?
// The purpose is to stop execution  of the function and return a specific value back to the code
// Can a function return multiple values?
//->no directly we can't use multiple return but we can simulate the value by returning it in an array or an object
function addition (a,b){
    console.log(a+b);
}
const result1= addition(40,120);
console.log(result1);


