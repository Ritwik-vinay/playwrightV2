//Filter outs the matching element
const users=[
    {username: "Admin",Active: true },
    {username: "manager",Active:false},
    {username: "guest", Active:true}
]
const activeUser= users.filter(user=>user.Active);
console.log(activeUser);
//Find() ->finds the matching element 
const userProfile= users.find(user=>user.username==="manager");

//Some: does atleast one element match returns true or false
const number=[1,2,3,4];
const matchNumber= number.some(num=>num>=4);
console.log(matchNumber);

//Every : does every number matches the condition return the boolean value
const nums =[2,4,6,8];
const evenNumbers= nums.every(num=>num%2==0);
console.log(evenNumbers);
//check if any test fails
const results = [
    "PASS",
    "PASS",
    "FAIL"
];
const hasFailed= results.some(result=>result==="FAIL")
console.log(hasFailed);


