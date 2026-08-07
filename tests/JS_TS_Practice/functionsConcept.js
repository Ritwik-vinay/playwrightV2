//What is function
//Function is simply reusable block of code which performs task

//Actions saperately executed
console.log("Logging into Application");
console.log("Entering the username");
console.log("Entering the Password");
console.log("Clicking log in Button");

//While entering the function we can use it as it is
// (old placeholder function removed)

// After only calling the function we can print the values
// Return values from the function so callers can use them
//basic function without parameter 
function login() {
    const loginMsg = "Logging into Application";
    const username = "Entering the username";
    const password = "Entering the Password";
    const submitButton = "Clicking log in Button";
    const func="Fucntion ending!!!!!!!!!!!!"
    console.log(func) ;

    // return an object containing the values you want to access outside
    return { loginMsg, username, password, submitButton };
}

// Call the function and access variables from the returned object
//const result = login();
// console.log(result.loginMsg);      // prints the login message
// console.log(result.username);      // prints the username string
// Or print all at once
//console.log(result);
console.log(login());

//Basic function with parameter

function greet(name){
    console.log("Good Morning ",name );
    
}
greet("ritwik");

//function return type
function sum(a,b){
    return a+b;
}
console.log(sum(10,12));

//Arrow function : Used to make the clear representation of the function
const val = (name)=>{
    return "Hello "+name 
}
console.log(val("Ritwik"));

//Shorter representation of the code
const input= (name)=>`Hello ${name}`;
console.log(input("RV"));





