const employee = {
    name: "Rahul",
    age: 30,
    company: "IBM"
};
const {name,age,company}=employee;
console.log(name);
console.log(age);
console.log(company);


const browsers = [
    "chrome",
    "firefox",
    "edge"
];
const[First , Second ,Third]=browsers

console.log(First);
console.log(Third);

const user = {
    username: "admin",
    password: "admin123"
};
const updateUsername = {
    ...user,
    role: "manager"
};
console.log(updateUsername);

const arr1 = [1,2];
const arr2 = [...arr1,3,4];

console.log(arr2);

const userProfile = {
    name: "John"
};
const newUser = {
    ...userProfile,
    name: "David"
};
console.log(newUser);

/*What is destructuring?
Why does Playwright use ({ page }) instead of (page)?
-> it relies on JavaScript Object Destructuring to deliver isolated testing environment called fixtures
Difference between spread operator and rest operator?
->Spread operator: Unpacks elements(expands),inside object/array literal or function call,individual Standalone items
->Rest Operator: Packs Element(condenses),Inside Function Parameters or Destructuring patterns, Consilidated array orbject
Why is spread operator useful in framework development?
-> To Add in .env folder in environment variable
What is the output of:
const obj1 = {a:1};
const obj2 = {...obj1, a:2};

console.log(obj2);
Output is a:2
*/
