//Exercise 1:
type Browser = "chrome" | "firefox" | "webkit";
const browser: Browser = "chrome";
// const browser1: Browser="edge";//this line will provide the error because the
//values is not present in the type declared
console.log(browser);
//Exercise 2:
type Status = "Pass" | "Fail" | "Skipped";
const newstatus: Status = "Pass";
//newstatus = "Success";//it will provide error as the values are already defined
//will not accept any other values
console.log(newstatus);

//Exercise: 3
//Creating a multiple data type acceptable variable 
type userId = number | string;

let userid : userId = 101;
userid = "EMP101";
//userid= true; //Gettign error as boolean is not assignable to this variable
console.log(userid);


//Exercise :4;
type Environment =
"Dev"|"QA"|"UAT"|"PROD"
let environment : Environment= "QA";
console.log(environment);

//Exercise : 5
//Difference between the values assigned to the type and only String is assigned to the type 

type BROWSER= string;
type Browse="Chrome"|"FIREFOX" |"EDGE";

let browser1: BROWSER= "chrome";
browser1: "any";
console.log(browser1);
//IT will not restrict any of the values it can take any value so if there is
//any value has spelling mistake it will hamper the production or delivery

//But if we restric as restricted in browse it will only accept those values other values will
//provide error message
//let browse: Browse="QA"; Invalid scenario
let browse: Browse= "Chrome";
console.log(browse);// it will only restrict to the value declared 

/*
Q1: What is a type Alias?
It is custom made datatype defining the values or datatype and restricts the variable which to store in the declared type
Q2: Difference between type alias and interface?
Interface is a object structure and extendable in the class
Whereas in typeAlias  is object structure, primitive type,union type, literal type, extendable 
Q3: what is a union type?
Allow multiple datatypes it when there is values assigned to the type variable
it should only create that variable value which are present in the type
Q4:Why do we use Union Types?
to make a custom data type where only the specific type of variable value is assigned or
only those values are assigned which are declared in the type variable
Q5:What are Literal Types?
Literal types in TypeScript allow you to specify the exact value a variable, property, or argument must hold,
 rather than just a broad primitive type like string or number.
 Q6: Difference between string vs "string"?
 -> string: where any value having the data type as string can be assigned to variable
 and "string": where any value other than "string" will not be assigned to the variable it means it restricted
 the input to the type variable.
*/





