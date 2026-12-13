// საშინაო დავალება - ლექცია 4

// 4.1. split და ინდექსები
let students = "nika luka mariami giorgi";
const studentNames = students.split(" ");

console.log("მასივის ტიპი:", typeof studentNames);
console.log("პირველი სახელი:", studentNames[0]);
console.log("ბოლო სახელი:", studentNames[studentNames.length - 1]);
console.log("მეორე სახელის პირველი ასო:", studentNames[1][0]);
console.log("სახელების რაოდენობა:", studentNames.length);


// 4.2. destructuring
let info = "nino beridze frontend kutaisi";
const [name, surname, profession, city] = info.split(" ");

console.log(`${name} ${surname}, ${profession}, ცხოვრობს ${city}-ში`);


// 4.3. replace და replaceAll
let text = "I like cats. cats are cute. cats are funny.";

console.log(text.replace("cats", "dogs"));
console.log(text.replaceAll("cats", "dogs"));

// სტრიქონის ძებნისას replace() პირველ დამთხვევას ცვლის, replaceAll() კი ყველა დამთხვევას.
let phone = "555-12-34-56";
console.log(phone.replaceAll("-", " "));


// 4.4. includes
let email = "nika@gmail.com";

function checkEmail(email) {
    if (email.includes("@")) {
        console.log("ელფოსტა სწორია");
    } else {
        console.log("ელფოსტა არასწორია");
    }
}

checkEmail(email);

email = "nikagmail.com";
checkEmail(email);

// პროგნოზი: false, რადგან includes() დიდ და პატარა ასოებს განასხვავებს.
console.log("Hello".includes("hello"));


// 4.5. სამმაგი ოპერატორი (ternary)
let score = 55;

console.log(score >= 51 ? "ჩააბარა" : "ვერ ჩააბარა");

if (score >= 51) {
    console.log("ჩააბარა");
} else {
    console.log("ვერ ჩააბარა");
}

// ორივე შემთხვევაში 55 ქულით იბეჭდება „ჩააბარა“.
// ternary ირჩევს დასაბეჭდ მნიშვნელობას, if/else კი ასრულებს შესაბამის ბლოკს.


// 4.6. ტოკენის ამოღება
let response = "Bearer abc123xyz";
const token = response.split(" ")[1];

console.log(token);
console.log(`Bearer ${token}`);


// 4.7. იწინასწარმეტყველე, მერე გაუშვი
let word = "hello";

word[0] = "J";
console.log(word); // პროგნოზი: hello

let arr = [1, 2, 3];

arr[0] = "a";
console.log(arr); // პროგნოზი: ["a", 2, 3]

let mixed = ["nika", 18, null, undefined, {}];

console.log(mixed.length); // პროგნოზი: 5
console.log(mixed[1]);     // პროგნოზი: 18
console.log(mixed[10]);    // პროგნოზი: undefined
console.log(typeof mixed); // პროგნოზი: object

// მასივის ელემენტების შეცვლა ინდექსით შეიძლება.
// სტრიქონი უცვლადია, ამიტომ word[0]-ზე მინიჭება ამ გაშვების რეჟიმში შედეგს არ ცვლის.


// 4.8. push, pop, shift, unshift
let queue = ["nika", "luka"];

// პროგნოზი push-ის შემდეგ: ["nika", "luka", "mariami"]
queue.push("mariami");
console.log(queue);

// პროგნოზი unshift-ის შემდეგ: ["giorgi", "nika", "luka", "mariami"]
queue.unshift("giorgi");
console.log(queue);

// პროგნოზი pop-ის შემდეგ: ["giorgi", "nika", "luka"], ამოღებული: "mariami"
const lastStudent = queue.pop();
console.log("ამოღებულია:", lastStudent);
console.log(queue);

// პროგნოზი shift-ის შემდეგ: ["nika", "luka"], ამოღებული: "giorgi"
const firstStudent = queue.shift();
console.log("ამოღებულია:", firstStudent);
console.log(queue);


// 4.9. ბონუსი
let input = "   nika bakradze   ";
const [firstName, lastName] = input.trim().split(" ");

const firstInitial = firstName.charAt(0).toUpperCase();
const lastInitial = lastName.charAt(0).toUpperCase();

console.log(`${firstInitial}.${lastInitial}.`);

const formattedFirstName = firstInitial + firstName.slice(1).toLowerCase();
const formattedLastName = lastInitial + lastName.slice(1).toLowerCase();

console.log(`${formattedFirstName} ${formattedLastName}`);
