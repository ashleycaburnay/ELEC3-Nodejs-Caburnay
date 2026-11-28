const operations = require("./operations.js");
const formatResult = require("./formatter.js");
const os = require("os");
const path = require("path");

const args = process.argv.slice(2);

const operation = args[0];
const num1 = Number(args[1]);
const num2 = Number(args[2]);

console.log("Operating System:", os.platform());
console.log("Calculator Folder:", path.basename(__dirname));
console.log("----------------------------");

if (!operations[operation]) {
    console.log("Invalid operation.");
    console.log("Available: add, subtract, multiply, divide, average");
    process.exit(1);
}

const result = operations[operation](num1, num2);

console.log(formatResult(operation, result));