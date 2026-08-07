/*
✅ Classes
✅ Objects
✅ Constructors
✅ this keyword
✅ Fields (Properties)
✅ Methods
✅ Access Modifiers
✅ Static Keyword
✅ Getters & Setters
✅ Why Playwright uses all of these
*/ 

//class
class Employee{
    constructor() {
        console.log("Constructor of the class Employee");
    }
    name: string = "Rahul";
    age: number=30;
    company: string= "EY";
}
const emp= new Employee();
console.log(emp);
class Employee2 {

    name = "Rahul";

    greet() {
        console.log("Hello " + this.name);
    }

}
const emp2= new Employee2();
console.log(emp2);

