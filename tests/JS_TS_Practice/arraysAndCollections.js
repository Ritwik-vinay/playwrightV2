//forEach()-> Do something for every element 
const browsers=["chrome","firfox","Edge"];
browsers.forEach(browser => {
    console.log(browser);
});
console.log('********');
//Conventional way to do this
for(const browser of browsers){
    console.log(`Browser displayed from for loop of ${browser}`);
}
//Playwright Ecample
const users1=[
    "admin",
    "manager",
    "guest"
]
console.log('********');
users1.forEach(user=>{
    console.log(`Running login test for ${user}`);
})
//map()->Transform every element and return new array
const number=[1,2,3];
const doubled= number.map(num=>num*2);
console.log('********');
console.log(doubled);
const users = [
    { username: "admin" },
    { username: "manager" },
    { username: "guest" }
];
const username = users.map(user=> user.username)
console.log('********');
console.log(username);
//filter()-> Keep only the matching element
const evenNumber = number.filter(num=>num%2==0);
console.log('********');
console.log(evenNumber);

