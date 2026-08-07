function greet(name){
    console.log(`hello ${name}`);
}

function processUser(callback){
    callback("Rahul");
}

// Pass the greet function as a callback
processUser(greet);

// You can also pass an anonymous callback directly:
// processUser(function(name) {
//     console.log(`Hi ${name}, welcome!`);
// });
