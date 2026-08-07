// Exercise 5: use try/catch to throw and print an error message
try {
  throw new Error("Login Failed");
} catch (err) {
  console.log(err.message);
}

// EX 6: Expected output:
// Login Failed
console.log(1);

async function test() {
    console.log(2);

    await Promise.resolve();

    console.log(3);
}

test();

console.log(4);
