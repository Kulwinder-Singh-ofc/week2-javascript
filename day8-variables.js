// ============================================
// DAY 8: Variables, Types & Template Literals
// ============================================

// --- const vs let ---

// Use const for things that won't change
const APP_NAME = "CredClone";
const VERSION = "1.0.0";
const TAX_RATE = 0.18;     // GST 18%

// Use let for things that will change
let userBalance = 50000;
let transactionCount = 0;

console.log(`${APP_NAME} v${VERSION}`);
console.log(`Starting balance: ₹${userBalance}`);

// Simulate a transaction
const billAmount = 2499;
const tax = billAmount * TAX_RATE;
const totalBill = billAmount + tax;

userBalance = userBalance - totalBill;     // let allows reassignment
transactionCount = transactionCount + 1;   // shorthand: transactionCount += 1

console.log(`Bill: ₹${billAmount} + Tax: ₹${tax} = Total: ₹${totalBill}`);
console.log(`New balance: ₹${userBalance}`);
console.log(`Transactions today: ${transactionCount}`);


// --- JavaScript Types ---
// JavaScript has these basic types:

const name = "Kulwinder";           // string
const age = 30;                     // number (no separate int/float like in Java!)
const isVerified = true;            // boolean
const middleName = null;            // null (intentionally empty)
let pendingKYC;                     // undefined (not yet assigned — different from null!)
const tags = ["fintech", "payments"]; // array
const user = { name: "Kulwinder", role: "developer" }; // object

// typeof tells you what type something is
console.log(typeof name);           // "string"
console.log(typeof age);            // "number"
console.log(typeof isVerified);     // "boolean"
console.log(typeof middleName);     // "object" (this is a known JavaScript bug! null shows as object)
console.log(typeof pendingKYC);     // "undefined"
console.log(typeof tags);           // "object" (arrays are objects in JS)
console.log(typeof user);           // "object"

// To check if something is an array:
console.log(Array.isArray(tags));    // true
console.log(Array.isArray(user));    // false