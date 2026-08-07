// function outer() {
//     let count = 0;
//     function inner() {
//         count++;
//         console.log(count);
//     }
//     // Return the inner function itself so the caller can invoke it later
//     return inner;
// }
// const counter = outer();
// counter();
// counter();
// counter();

function createRetry(maxRetries) {
    let retries = 0;
    return function () {
        retries++;
        console.log(
            `Retry ${retries}/${maxRetries}`
        );
    }
}
const retry= createRetry(3);
retry();
retry();
retry();
function outer() {
    let name = "Rahul";

    function inner() {
        console.log(name);
    }

    return inner;
}

const fn = outer();

fn();
function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    }
}

const c = counter();

console.log(c());
console.log(c());
console.log(c());

for (var i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}