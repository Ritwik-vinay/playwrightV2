const numbers = [10, 20, 30, 40];
const newNumbers= numbers.map(num=>num*2);
console.log(newNumbers);
//Returns only even numbers
const numValues = [1,2,3,4,5,6,7,8];
const evenNumber= numValues.filter(num=>num%2==0);
console.log(evenNumber);
//Find only rahul
const users = [
    {name:"John"},
    {name:"David"},
    {name:"Rahul"}
];
const username = users.find(user=>user.name==="Rahul");
console.log(username);

const statuses = [200,200,404,200];
const failedStatus= statuses.some(status=>status>=400);
console.log(`Has failed status ? ${failedStatus}`);
//Verify whether all the test pass
const results = ["PASS","PASS","PASS"];
const passResult = results.every(result=>result=="PASS");
console.log(`All the test are pass? ${passResult}`);

//Only print the keys
const users1 = [
    {username:"admin"},
    {username:"manager"},
    {username:"guest"}
];
const usernames = users1.map(
    user => user.username
);

console.log(usernames);
/*Difference between map() and forEach()?
-> map()-> creates a new array with the updated condition list
-> forEach()-> iterates the values from the arrays
Difference between find() and filter()?
-> find()-> Extracts a subset of multiple items.A new array containing all matches
-> filter()-> locates a specific individual item The exact element value/object itself.
Why does map() return a new array?
-> After the condition applies the values changes and entered into a new array
Which method would you use to validate all API responses are 200?
-> some() : is used to validate all API responses 
Which method would you use to check whether at least one API request failed?
-> FIND(): is used to validate the API request failed
 */