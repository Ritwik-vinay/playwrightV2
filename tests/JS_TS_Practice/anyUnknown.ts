let valueInput: any = 10;
valueInput = "Rahul";
valueInput = true;
console.log(valueInput);
// We use any where we don't know about the values which are getting assigned to the instance
// Now Demerit is that if we use any there is no restriction, no protection , no error, no checks
//Instead we can use the "Unknown" which can be assigned in place of unknown
//I don't know what this is yet,
//but you must check before using it.
let
    val = "thirty";
//To validate we can use
if (typeof val == "string") {
    console.log(val.length);
}

/*
What is any?
Any is the keyword to define where we don't know the exact datatype we are going to use or we are getting
like in API response we can get the response as String or number or boolean so to capture that we can use any
Why should any be avoided?
Any should be avoided because it is not having any protection, no error in the code is displayed, no checks are displayed
so if we want to check some of the specific values that it might pass but the data entered can be wrong it might 
be expecting string and getting integer so we can use Unknown instead
Difference between any and unknown?
Any: completely ignores the typescript checking while Unknown enforces strict safety by forcing you to check the 
type before performing the operation
Which is safer: any or unknown?
Unknown is safer as per the typescript where we have to identify strict mode of practice while writing the code
*/ 

