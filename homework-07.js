// საშინაო დავალება - ლექცია 7
// re:educate - Backend Engineering

// 1. ობიექტის მეთოდი
console.log("\n1. ობიექტის მეთოდი");

const rectangle = {
    width: 10,
    height: 5,

    getArea: function () {
        return this.width * this.height;
    },

    getPerimeter: function () {
        return 2 * (this.width + this.height);
    }
};

console.log("ფართობი:", rectangle.getArea());
console.log("პერიმეტრი:", rectangle.getPerimeter());

// 2. ობიექტების მასივი
console.log("\n2. ობიექტების მასივი");

const people = [
    { name: "Giorgi", age: 21 },
    { name: "Nika", age: 19 },
    { name: "Mariam", age: 25 },
    { name: "Lika", age: 30 },
];

console.log("forEach:");
people.forEach((person) => {
    console.log(person.name);
});

let names = people.map((person) => person.name);
console.log("map:", names);

let totalAge = people.reduce((sum, person) => sum + person.age, 0);
console.log("ასაკების ჯამი:", totalAge);

// 3. filter + reduce
console.log("\n3. filter + reduce");

const products = [
    { title: "Mouse", price: 15 },
    { title: "Keyboard", price: 45 },
    { title: "USB Cable", price: 7 },
    { title: "Headphones", price: 29.9 },
    { title: "Webcam", price: 52 },
];

let expensiveProducts = products.filter((product) => product.price > 20);
let totalPrice = expensiveProducts.reduce((sum, product) => sum + product.price, 0);

console.log("20 დოლარზე ძვირი პროდუქტები:", expensiveProducts);
console.log("ფასების ჯამი:", totalPrice.toFixed(2), "დოლარი");

// 4. ობიექტების დალაგება
console.log("\n4. ობიექტების დალაგება");

const movies = [
    { title: "Inception", year: 2010 },
    { title: "Interstellar", year: 2014 },
    { title: "Memento", year: 2000 },
    { title: "Tenet", year: 2020 },
];

// sort() მასივს ცვლის, ამიტომ ორივეჯერ ასლს ვალაგებთ.
let moviesAscending = [...movies].sort((a, b) => a.year - b.year);
let moviesDescending = [...movies].sort((a, b) => b.year - a.year);

console.log("ზრდადობით:", moviesAscending);
console.log("კლებადობით:", moviesDescending);
console.log("ორიგინალი:", movies);

// 5. ყველაზე ძვირი
console.log("\n5. ყველაზე ძვირი");

const laptops = [
    { model: "Dell XPS 13", price: 1800 },
    { model: "MacBook Pro 14", price: 2499 },
    { model: "Lenovo ThinkPad X1", price: 2100 },
    { model: "Asus Zephyrus G14", price: 1999 },
];

let sortedLaptops = [...laptops].sort((a, b) => b.price - a.price);
let firstLaptop = sortedLaptops[0];
console.log("sort:", firstLaptop.model, firstLaptop.price);

let mostExpensive = laptops.reduce((max, laptop) => {
    if (laptop.price > max.price) {
        return laptop;
    }
    return max;
}, laptops[0]);

console.log("reduce:", mostExpensive.model, mostExpensive.price);

// 6. რა დაიბეჭდება?
console.log("\n6. რა დაიბეჭდება?");

// მოსალოდნელი შედეგები: luka, lika
const obj = { name: "giorgi", age: 44 };
obj.name = "luka";
console.log(obj.name);

let word = "lika";
word[0] = "n";
console.log(word);

// const-ის მიუხედავად, ობიექტის თვისების შეცვლა შეგვიძლია.
// აქ იმავე ობიექტის name თვისებას ახალი მნიშვნელობა მივანიჭეთ.
// სტრიქონის ცალკეულ სიმბოლოს ინდექსით ვერ შევცვლით.
// "nika" რომ მივიღოთ, შეგვიძლია დავწეროთ word = "nika".

// 7. გამოძახებების რიგი
console.log("\n7. გამოძახებების რიგი");

// მოსალოდნელი თანმიმდევრობა: 1, 2, 3, 4
function one() {
    console.log(1);
    two();
}

function two() {
    console.log(2);
    three();
}

function three() {
    console.log(3);
}

one();
console.log(4);

// 4 ბოლოს იბეჭდება, რადგან ჯერ one() უნდა დასრულდეს.

// 8. callback
console.log("\n8. callback");

function calculate(a, b, callback) {
    return callback(a, b);
}

console.log("ჯამი:", calculate(4, 5, (x, y) => x + y));
console.log("ნამრავლი:", calculate(4, 5, (x, y) => x * y));
console.log("მეტი რიცხვი:", calculate(4, 5, (x, y) => Math.max(x, y)));

// ბოლო ოთხი დავალება დამოუკიდებლად მუშაობს.
// ამიტომ მონაცემები შეიძლება უკუთვლის დასრულებამდე დაიბეჭდოს.

// 9. setTimeout
console.log("\n9. setTimeout");

// მოსალოდნელი რიგი: დაწყება, დასასრული, ტაიმერი ჩაირთო
console.log("დაწყება");

setTimeout(() => {
    console.log("ტაიმერი ჩაირთო");
}, 2000);

console.log("დასასრული");

// setTimeout კოდის შესრულებას არ აჩერებს, ამიტომ "დასასრული" მაშინვე იბეჭდება.
// "ტაიმერი ჩაირთო" დაახლოებით 2 წამში დაიბეჭდება.

// 10. setInterval
console.log("\n10. setInterval");

let count = 5;

const interval = setInterval(() => {
    console.log(count);

    if (count === 1) {
        console.log("დასრულდა!");
        clearInterval(interval);
    } else {
        count--;
    }
}, 1000);

// 11. fetch
async function getUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();

    console.log("\n11. fetch");

    console.log("სახელები და ელფოსტა:");
    users.forEach((user) => {
        console.log(user.name, "-", user.email);
    });

    console.log("ქალაქები:");
    users.forEach((user) => {
        console.log(user.address.city);
    });
}

getUsers();

// 12. ბონუსი
async function getTodos() {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todos = await res.json();

    let completed = todos.filter((todo) => todo.completed === true).length;
    let incomplete = todos.length - completed;

    console.log("\n12. ბონუსი");
    console.log(`შესრულებულია: ${completed}, არ არის: ${incomplete}`);
}

getTodos();
