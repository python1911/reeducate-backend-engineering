// საშინაო დავალება - ლექცია 6
// re:educate - Backend Engineering

// 1. პირველი ფუნქცია
console.log("\n1. პირველი ფუნქცია");

function greet(name = "სტუმარი") {
    console.log(`გამარჯობა, ${name}!`);
}

greet("nika");
greet("luka");
greet("ana");
greet();

// 2. return
console.log("\n2. return");

function add(a, b) {
    return a + b;
}

function isAdult(age) {
    return age >= 18;
}

function getFullName(first, last) {
    let firstName = first[0].toUpperCase() + first.slice(1);
    let lastName = last[0].toUpperCase() + last.slice(1);
    return `${firstName} ${lastName}`;
}

console.log(add(5, 3));
console.log(isAdult(17));
console.log(isAdult(18));
console.log(getFullName("nika", "bakradze"));

// console.log შედეგს კონსოლში ბეჭდავს.
// return ფუნქციის მუშაობას ასრულებს და მნიშვნელობას აბრუნებს.
// დაბრუნებული მნიშვნელობა შეგვიძლია ცვლადში შევინახოთ.

// 3. arrow function
console.log("\n3. arrow function");

// ცალკე ბლოკში იგივე სახელების გამოყენება შეგვიძლია.
{
    const add = (a, b) => a + b;

    const isAdult = (age) => age >= 18;

    const getFullName = (first, last) => {
        let firstName = first[0].toUpperCase() + first.slice(1);
        let lastName = last[0].toUpperCase() + last.slice(1);
        return `${firstName} ${lastName}`;
    };

    console.log(add(5, 3));
    console.log(isAdult(17));
    console.log(isAdult(18));
    console.log(getFullName("nika", "bakradze"));
}

// 4. filter
console.log("\n4. filter");

let nums = [3, -7, 12, 0, -1, 25, 8, -20];

let positiveNums = nums.filter((num) => num > 0);
let evenNums = nums.filter((num) => num % 2 === 0);
let betweenNums = nums.filter((num) => num > 5 && num < 20);

console.log("დადებითი რიცხვები:", positiveNums);
console.log("ლუწი რიცხვები:", evenNums);
console.log("5-ზე მეტი და 20-ზე ნაკლები:", betweenNums);

// 5. map
console.log("\n5. map");

let prices = [10, 25, 40, 5];

let doubledPrices = prices.map((price) => price * 2);
let discountedPrices = prices.map((price) => price - price * 0.1);

console.log("გაორმაგებული ფასები:", doubledPrices);
console.log("ფასები 10% ფასდაკლებით:", discountedPrices);
console.log("საწყისი ფასები:", prices);

// 6. filter + map ჯაჭვი
console.log("\n6. filter + map ჯაჭვი");

let students = ["nika", "luka", "mariami", "giorgi", "ana"];

let longNames = students
    .filter((name) => name.length > 4)
    .map((name) => name.toUpperCase());

console.log(longNames);

// 7. some და every
console.log("\n7. some და every");

let ages = [22, 17, 30, 19];

let hasMinor = ages.some((age) => age < 18);
let allAdults = ages.every((age) => age >= 18);

console.log("არის ვინმე არასრულწლოვანი?", hasMinor);
console.log("ყველა სრულწლოვანია?", allAdults);

// every მხოლოდ მაშინ აბრუნებს true-ს, როცა ყველა ელემენტი აკმაყოფილებს პირობას.
// 17 ნაკლებია 18-ზე, ამიტომ every აბრუნებს false-ს.

// 8. reduce
console.log("\n8. reduce");

let cart = [12, 40, 7, 100, 15];

let total = cart.reduce((sum, price) => sum + price, 0);

let maxPrice = cart.reduce((max, price) => {
    if (price > max) {
        return price;
    }
    return max;
}, cart[0]);

console.log("ჯამი:", total);
console.log("ყველაზე დიდი რიცხვი:", maxPrice);

// 9. sort
console.log("\n9. sort");

let scores = [45, 100, 7, 33, 90, 5];

console.log("არგუმენტის გარეშე:", scores.sort());

// 100 პირველ ადგილზე აღმოჩნდა, რადგან sort() არგუმენტის გარეშე
// რიცხვებს სტრიქონებად ადარებს. "100" იწყება "1"-ით, "33" კი "3"-ით.

console.log("ზრდადობით:", scores.sort((a, b) => a - b));
console.log("კლებადობით:", scores.sort((a, b) => b - a));

// 10. == და ===
console.log("\n10. == და ===");

// მოსალოდნელი შედეგები
console.log(8 == "8");           // true
console.log(8 === "8");          // false
console.log(0 == false);         // true
console.log(0 === false);        // false
console.log("" == 0);            // true
console.log(null === undefined); // false

// მირჩევნია ===, რადგან შედარებისას ტიპებს ავტომატურად არ გარდაქმნის.
// მაგალითად, რიცხვი 8 და სტრიქონი "8" სხვადასხვა ტიპისაა.

// 11. ობიექტი
console.log("\n11. ობიექტი");

const book = {
    title: "1984",
    author: "George Orwell",
    year: 1949,
    pages: 300
};

console.log(book.title);
console.log(book.author);
console.log(book.year);
console.log(book.pages);

book.isRead = false;
book.pages = 328;
delete book.year;

console.log(book);

// const-ის გამო book-ს სხვა ობიექტს ვერ მივანიჭებთ.
// იმავე ობიექტის თვისებების დამატება, შეცვლა და წაშლა შეგვიძლია.

// 12. destructuring ობიექტზე
console.log("\n12. destructuring ობიექტზე");

const user = { name: "luka", age: 22, city: "batumi" };

const { name, age, city } = user;
console.log(`სახელი: ${name}, ასაკი: ${age}, ქალაქი: ${city}`);

const { phone } = user;
console.log(phone);

// დაიბეჭდება undefined, რადგან user ობიექტს phone თვისება არ აქვს.

// 13. ბონუსი: ყველაფერი ერთად
console.log("\n13. ბონუსი: ყველაფერი ერთად");

let products = [
    { name: "laptop", price: 1500 },
    { name: "mouse", price: 30 },
    { name: "phone", price: 900 },
    { name: "cable", price: 10 },
];

function getExpensiveProductNames(products) {
    let expensiveProducts = products.filter((product) => product.price > 100);
    return expensiveProducts.map((product) => product.name);
}

let productNames = getExpensiveProductNames(products);
console.log("პროდუქტების სახელები:", productNames);

// ჯამისთვის ფასებიც გვჭირდება, ამიტომ პროდუქტებს ისევ ფასით ვარჩევთ.
let totalPrice = products
    .filter((product) => product.price > 100)
    .reduce((sum, product) => sum + product.price, 0);

console.log("ფასების ჯამი:", totalPrice);
