// ==================================================
// Homework 01 - JavaScript Fundamentals
// ==================================================


// --------------------------------------------------
// Task 1.1 - Tweet Counter
// --------------------------------------------------

console.log("\nTask 1.1 - Tweet Counter");

const tweet = "დღეს პირველად დავწერე JavaScript კოდი!";
const maxLength = 280;

const tweetLength = tweet.length;
const remainingLength = maxLength - tweetLength;

console.log("Tweet length: " + tweetLength);
console.log("Remaining characters: " + remainingLength);


// --------------------------------------------------
// Task 1.2 - Information Card
// --------------------------------------------------

console.log("\nTask 1.2 - Information Card");

// const - სახელისა და გვარის შეცვლას არ ვაპირებთ.
const firstName = "ნინო";
const lastName = "ბერიძე";

// let - ქალაქისა და ასაკის განახლება შეიძლება დაგვჭირდეს.
let city = "თბილისში";
let age = 22;

const sentence = "მე ვარ " + firstName + " " + lastName +
    ", ვცხოვრობ " + city + ", " + age + " წლის ვარ";

console.log(sentence);
console.log("Sentence length: " + sentence.length);


// --------------------------------------------------
// Task 1.3 - String Length and Type Coercion
// --------------------------------------------------

console.log("\nTask 1.3 - String Length and Type Coercion");

console.log("".length);      // 0
console.log(" ".length);     // 1
console.log("hello".length); // 5
console.log("😀".length);    // 2
console.log(typeof "5");     // string
console.log(typeof 5);       // number
console.log("5" + 5);        // "55"

// length ითვლის UTF-16 კოდის ერთეულებს.
// მოცემული ემოჯის წარმოსადგენად საჭიროა ორი ერთეული.

// "5" + 5 არის Implicit Type Coercion-ის მაგალითი.
// რიცხვი ავტომატურად გარდაიქმნება String-ად
// და ხდება ტექსტების გაერთიანება (Concatenation).


// --------------------------------------------------
// Task 1.4 - Errors, LHS and RHS Lookup
// --------------------------------------------------

console.log("\nTask 1.4 - Errors, LHS and RHS Lookup");

const name = "Nino";

// name = "Giorgi";

// TypeError: Assignment to constant variable.
// const ცვლადისთვის ახალი მნიშვნელობის მინიჭება დაუშვებელია.
// name - LHS Lookup (ჩაწერა).
// "Giorgi" - String Literal, Lookup არ სჭირდება.


let score = 10;

// let total = score + bonus;

// ReferenceError: bonus is not defined.
// bonus ცვლადი არ არის გამოცხადებული.
// total - LHS მხარე (Initialization).
// score - RHS Lookup (წარმატებული).
// bonus - RHS Lookup (წარუმატებელი).


// console.log(greeting);

// ReferenceError: greeting is not defined.
// greeting ცვლადი არ არის გამოცხადებული.
// greeting - RHS Lookup (წარუმატებელი).
// LHS Lookup არ გვაქვს.


// --------------------------------------------------
// Task 1.5 - Primitive Values and Object References
// --------------------------------------------------

console.log("\nTask 1.5 - Primitive Values and Object References");

let a = "hello";
let b = a;

b = "bye";

console.log(a); // hello

// String პრიმიტიული მონაცემთა ტიპია.
// ხდება მნიშვნელობის კოპირება (Copy by Value).
// b-სთვის ახალი მნიშვნელობის მინიჭება a-ზე არ მოქმედებს.


let obj1 = { text: "hello" };
let obj2 = obj1;

obj2.text = "bye";

console.log(obj1.text); // bye

// კოპირდება ობიექტის რეფერენსი და არა თავად ობიექტი.
// obj1 და obj2 ერთსა და იმავე ობიექტზე მიუთითებენ.
// ამიტომ ობიექტის თვისების ცვლილება ორივე
// ცვლადის საშუალებით ჩანს.