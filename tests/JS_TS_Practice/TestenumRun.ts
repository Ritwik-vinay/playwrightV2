//An enum (short for enumeration) is a TypeScript construct 
// that lets you declare a set of named constants
//  It improves code readability and helps prevent invalid values.

/*
Why do we use Enums?
Readability: Direction.Up is much clearer than a magic number 0 or string "UP".
Type Safety: The compiler ensures only valid enum members are used.
Self-documenting code: The intent of a value is explicit.
Centralized definition: All related constants live in one place.
IntelliSense / autocomplete support in editors.

Difference between Numeric Enum and String Enum
Numeric Enum: Auto-incrementing numbers (starts at 0), Reverse Mapping,Create object with both direction
String Enum: Must explicitly assign strings,Creates simpler object

Which enum type is preferred in frameworks
String enums are generally preferred in modern frameworks and libraries

Difference between Enum and Literal Types
ENUM: declaration: enum Direction { Up },Fixed set, can be extended carefully, Can bloat bundle
Literal types: declaration: type Direction = "Up" | "Down", Very flexible, easy to combine,Excellent (disappears in compilation)

What is a Const Enum?
A const enum is a special kind of enum that is completely erased at compile time.

*/
const enum Color {
    Red,      // 0
    Green,    // 1
    Blue = 5  // 5 (manual)
}
const color = Color.Blue;
console.log(color);

const enum HttpStatus {
    OK = "OK",
    NotFound = "NOT_FOUND",
    InternalError = "INTERNAL_ERROR"
}
const enum Browser {
    CHROME = "chrome",
    FIREFOX = "firefox",
    WEBKIT = "webkit"
}
const browser= Browser.FIREFOX;
console.log(browser);
