const assert = require("assert");
const getMessage = require("./app");

assert.strictEqual(
    getMessage(),
    "Hello from Jenkins CI/CD Pipeline - v1"
);

console.log("TEST PASSED ✔");
