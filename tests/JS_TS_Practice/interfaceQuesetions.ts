//Create a Employee interface having mentioned properties: name age company
interface Employee {
    Empname: string;
    age: number;
    company: string;
};
const employee: Employee = {
    Empname: "Rahul",
    age: 50,
    company: "Maantic",
}
// const empDetail= empDetails(employee);
console.log(employee);

interface BrowserCongig {
    browser: string;
    headless: boolean;
    timeout: number;
};
const details: BrowserCongig = {
    browser: "chrome",
    headless: true,
    timeout: 500,

}
console.log(details);

//Create a interface user where email is optional
interface User {
    username: string;
    yearOfBirth: number;
    email?: string;
};

const user: User={
    username:"Rahul",
    yearOfBirth: 1995,
    email:"rahul@gmail.com"
};
const user1: User={
    username:"Ram",
    yearOfBirth:1994
}
console.log(user);
console.log(user1);

//Creating a product interface where the id should be READONLY

interface Product{
   readonly productId: number;
   productName: string;
   productQuantity: number;
   productDisptched: boolean;
}

const product: Product={
    productId: 101,
    productName:"rice",
    productQuantity:10,
    productDisptched:false,
}

const product2: Product={
    productId:200,
    productName:"Wheat",
    productQuantity:5,
    productDisptched:true,
}
console.log(product);
console.log(product2);

/*
Interface: It is blueprint of the object's actions
Objects are created in interfaces but action performed later. It is an blueprint of the object 
which defined how the objects should be look like
Interfaces useful in Framework development?
Interfaces are useful in framework development because we can create an Interface
and keep it in single file and we can extract those interfaces properties in other files as needed
so that if there is any change in after six months also we can easily go to the interface created and
assign new object it will also show where other we have to modify in the Framework
After implementing Interface:
Framework is : more Radable, maintainable, cleaner to view any new person can modify accordingly easily

Required and optional properties in TS: 
In interface the fields those are required should be act as a mandatory field while assigning the value but
Optional is something in which value can be asssigned or cannot be assigned 
it depends on the requirement if the value is not assigned then also it will not throw any error but
in required if the value is not assigned then it will show error while writing the code

What does readonly Do?
readOnly keyword is used where we don't want our input to be changed as in if there is any id mentioned in the '
code it should not be touched by mistake also in that case we use readOnly

Why are interfaces heavily used in Playwright frameworks?
it is basically used because it make the framewrok more maintainable, readable, cleaner and also if any new tester or developer
want to check the properties of any field they can check the field's properties in interface and they can even update them easily and cleaner way

*/