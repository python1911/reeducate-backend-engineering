// Homework 02 - Lecture 2

// 2.1. Name capitalization

let name = "gIoRgI";
let correctedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

console.log(correctedName);


// 2.2. Initials

let firstName = "nika";
let lastName = "bakradze";

console.log(`${firstName.charAt(0).toUpperCase()}.${lastName.charAt(0).toUpperCase()}.`);


// 2.3. Date extraction

let date = "2026-12-03";

let year = date.slice(0, 4);
let month = date.slice(5, 7);
let day = date.slice(8, 10);

console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);


// 2.4. Password validation

let password = "abc123";

if (password.length < 8) {
    console.log("პაროლი მოკლეა");
} else {
    console.log("პაროლი კარგია");
}

// Test with a password containing 8 characters.
password = "abc12345";

if (password.length < 8) {
    console.log("პაროლი მოკლეა");
} else {
    console.log("პაროლი კარგია");
}


// 2.5. Truthy and falsy values

// არა - an empty string is falsy.
if ("") { console.log("კი"); } else { console.log("არა"); }

// კი - a non-empty string containing a space is truthy.
if (" ") { console.log("კი"); } else { console.log("არა"); }

// კი - the string "0" is truthy.
if ("0") { console.log("კი"); } else { console.log("არა"); }

// არა - the number 0 is falsy.
if (0) { console.log("კი"); } else { console.log("არა"); }

// კი - the non-empty string "false" is truthy.
if ("false") { console.log("კი"); } else { console.log("არა"); }


// 2.6. User profile

const user = {
    name: "გიორგი",
    age: 25,
    city: "თბილისი"
};

console.log(`მე ვარ ${user.name}, ვარ ${user.age} წლის, ვცხოვრობ ${user.city}-ში`);

if (user.age >= 18) {
    console.log("სრულწლოვანია");
} else {
    console.log("არასრულწლოვანია");
}


// 2.7. Bonus - Card number masking

let card = "1234567812345678";
let lastFour = card.slice(-4);

console.log(`**** **** **** ${lastFour}`);
