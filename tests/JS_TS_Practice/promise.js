//A promise is simply a value that will be available later
//Think about Login -> first try to login then either login or rejected
const promise = new Promise((resolve, reject) => {
    const success = true;
    if (success) {
        resolve("Login successful");
    } else {
        reject("Login Failed")
    }
})

//consuming promise using .then()
// promise.then(
//         result=>{
//             console.log(result);

//         }).catch(error=>{
//             console.log(error);

//         })
//There is not use of any then() and catch() instead we are using async and await
function getData() {
    return Promise.resolve("User Data")
}
async function fetchUser() {
    const result = await getData();
    console.log(result);

}
fetchUser();
//Why await needs async: Await is only used in the async function
async function login() {
    const result = await apicall();
}

/*
What is the difference between synchronous and asynchronous code?
->Synchronisation allows the code to wait for the other code to execute
-> asynchronous allows the code to runs subsequently and it doesn't wait for the other action to get performed
What are the states of a Promise?
There are 3 stages of promis
Pending
Fulfilled 
Rejected
Why does await require async?
-> Without syncronisation the await will thorw error and will not wait for other actions to be performed
 it fundamentally alters how a function executes, 
 forcing it to immediately pause and return a wrapper object (like a Promise)
  to the caller so the rest of the application doesn't freeze

What problem does Promise.all() solve?
Promise.all will take exact time to execute the code if first function is taking 3 sec
then teh secound function will also take same time and it willexecute the function parellaly
solves the problem of inefficient sequential execution and messy coordination when handling multiple independent asynchronous operations.
Why does Playwright use async/await everywhere?
because every browser intraction  is a time consuming ,network dependent operation
that returns a JavaScript  Promise
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

output is 
A C B
*/
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

console.log('*************');
async function test() {
    return "Playwright";
}

test().then(console.log);

async function getUser() {
    return "Admin";
}
console.log(await getUser());

const users = Promise.all([
    Promise.resolve("John"),
    Promise.resolve("David"),
    Promise.resolve("Rahul"),
]);

(async function printUsers() {
    const results = await users;
    // Print array and each value
    console.log(results);
    results.forEach((u) => console.log(u));
})();

