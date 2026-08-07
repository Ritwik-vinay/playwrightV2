class student {
    name: string = "Rahul";
    age: number = 40;
    college: string = "Arya college of Engg and IT";
}
const stu = new student();
console.log(stu);

class Calculator {
    add(a: number, b: number) {
        return a + b;
    }
    multiply(a: number, b: number) {
        return a * b;
    }
}
const cal = new Calculator();
console.log(cal.add(10, 10));
console.log(cal.multiply(10, 10));

class Browser {
    browserName: string = "Chrome";
    launch() {
        console.log("Launching " + this.browserName);
    }
}
const browser = new Browser();
browser.launch();

class NewEmployee {
    constructor() {
        console.log("Employee object Created");
    }
}
const newEmp1 = new NewEmployee();
const newEmp2 = new NewEmployee();
/*
What is a class?
- A class is a blueprint that defines the properties and behavior of objects.
What is an object?
- A object is the real instance created from a class

Difference between class and object?
- a class is a blueprint or template used to construct data structures,
 while an object is the actual, concrete instance created from that 
 blueprint.Think of a class as a recipe or architectural drawing,
  and an object as the actual cake or physical building created from it.
   Under the hood, JavaScript is a prototype-based language,
    meaning the class keyword is actually syntactic sugar
 over JavaScript's existing object prototype system.
 
Why do we use the new keyword?
-> In TypeScript, we use the new keyword to instantiate a class or 
invoke a constructor function to create a fresh object instance. 
It allocates memory for a new object, links its prototype, 
and sets up its unique execution context.

What is a constructor?
->A constructor is a special method inside a class that automatically runs 
when you create a new instance of that class using the new keyword. 
Its main purpose is to initialize the object's properties and
 set up any initial data or configuration the class needs.

Can a class have multiple constructors in TypeScript?
->No, a TypeScript class cannot have multiple runtime constructor implementations

What is the this keyword?
-> this keyword refers to the current execution context or the object that is invoking the code

Difference between a method and a function?
->  a function is a standalone block of code that can be 
called independently anywhere, 
while a method is a function associated with a class or an object

Why are classes heavily used in Playwright frameworks?
 to implement the Page Object Model (POM) design pattern, which structures automation code for long-term maintenance and scalabilit
*/


