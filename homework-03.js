// საშინაო დავალება - ლექცია 3

// 3.1. trim

let input = "     nika     ";

console.log(input);
console.log(input.trim());
console.log("საწყისი სიგრძე:", input.length);
console.log("trim-ის შემდეგ:", input.trim().length);

// საწყისი სტრიქონის სიგრძეა 14, trim-ის შემდეგ კი - 4.
// განსხვავება 10 სიმბოლოა, რადგან trim() სტრიქონის დასაწყისიდან
// და ბოლოდან აშორებს გამოტოვებებს (spaces), მაგრამ საწყის სტრიქონს არ ცვლის.


// 3.2. ცარიელი ველის შემოწმება

let userInput = "      ";

if (userInput.trim() === "") {
    console.log("ველი ცარიელია");
} else {
    console.log(`გამარჯობა, ${userInput.trim()}`);
}

// პირველი შემთხვევა
userInput = "   ";

if (userInput.trim() === "") {
    console.log("ველი ცარიელია");
} else {
    console.log(`გამარჯობა, ${userInput.trim()}`);
}

// მეორე შემთხვევა
userInput = "giorgi";

if (userInput.trim() === "") {
    console.log("ველი ცარიელია");
} else {
    console.log(`გამარჯობა, ${userInput.trim()}`);
}

// მესამე შემთხვევა
userInput = "  luka  ";

if (userInput.trim() === "") {
    console.log("ველი ცარიელია");
} else {
    console.log(`გამარჯობა, ${userInput.trim()}`);
}


// 3.3. split

let sentence = "I love JavaScript very much";
let words = sentence.split(" ");

console.log(words);
console.log("სიტყვების რაოდენობა:", words.length);
console.log("პირველი სიტყვა:", words[0]);
console.log("ბოლო სიტყვა:", words[words.length - 1]);


// 3.4. destructuring

let data = "nika bakradze 25 tbilisi";
let [firstName, lastName, age, city] = data.split(" ");

console.log(`${firstName} ${lastName}, ${age} წლის, ცხოვრობს ${city}-ში`);


// 3.5. თარიღი, მეორე გზა

let date = "2026-12-08";
let [year, month, day] = date.split("-");

console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);

// ამ შემთხვევაში split() მირჩევნია, რადგან თარიღის ნაწილები დეფისითაა
// გამოყოფილი და მათი ამოღება ინდექსების მითითების გარეშე შეიძლება.
// destructuring-თან ერთად კოდი უფრო მოკლე და გასაგებია.


// 3.6. REST თეორია

// ა) GET - პროდუქტების სიის მიღება გვინდა, მონაცემების შეცვლის გარეშე.
// ბ) POST - სერვერზე ახალი მომხმარებლის შექმნა გვინდა.
// გ) PUT - არსებული მომხმარებლის მონაცემების განახლება გვინდა მისი id-ის მიხედვით.
// მხოლოდ სახელის შეცვლისას PATCH უფრო ზუსტია, რადგან ნაწილობრივი განახლება ხდება.
// მოცემული ოთხი მეთოდიდან კი PUT-ს გამოვიყენებდით სრული რესურსის განახლებისთვის.
// დ) DELETE - არსებული კომენტარის წაშლა გვინდა მისი id-ის მიხედვით.
// ე) GET - ჩვენი პროფილის მონაცემების მიღება გვინდა სერვერიდან.


// 3.7. request და response

// Request არის მოთხოვნა, რომელსაც კლიენტი უგზავნის სერვერს მონაცემების
// მისაღებად ან გარკვეული მოქმედების შესასრულებლად.
// Response არის სერვერის პასუხი ამ მოთხოვნაზე, რომელიც შეიძლება შეიცავდეს
// მონაცემებს, სტატუსის კოდს ან შეცდომის შესახებ ინფორმაციას.

// Frontend არის აპლიკაციის ნაწილი, რომელსაც მომხმარებელი ხედავს და იყენებს,
// ხოლო Backend ამუშავებს მოთხოვნებს, ასრულებს ბიზნესლოგიკას და საჭიროების
// შემთხვევაში მუშაობს მონაცემთა ბაზასთან.
// Frontend და Backend ერთმანეთს, მაგალითად, HTTP მოთხოვნებითა და პასუხებით უკავშირდებიან.


// 3.8. ბონუსი: დაწერეთ request

// მეთოდი: POST
// მისამართი (მაგალითად): /products
// Body (JSON ფორმატში):
// {
//     "name": "Laptop",
//     "price": 1500
// }
