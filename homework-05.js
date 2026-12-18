// საშინაო დავალება - ლექცია 5
// re:educate - Backend Engineering

// 1. FizzBuzz
console.log("\n1. FizzBuzz");

for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// 2. კალათის ჯამი
console.log("\n2. კალათის ჯამი");

let prices = [12.5, 40, 7.99, 120, 15];
let total = 0;
let maxPrice = prices[0];
let minPrice = prices[0];

for (let i = 0; i < prices.length; i++) {
    total += prices[i];

    if (prices[i] > maxPrice) {
        maxPrice = prices[i];
    }

    if (prices[i] < minPrice) {
        minPrice = prices[i];
    }
}

let averagePrice = total / prices.length;

console.log("ყველა ფასის ჯამი:", total.toFixed(2));
console.log("ყველაზე ძვირი ნივთი:", maxPrice);
console.log("ყველაზე იაფი ნივთი:", minPrice);
console.log("საშუალო ფასი:", averagePrice.toFixed(2));

if (total > 150) {
    console.log("10% ფასდაკლება გეკუთვნით");
    let discountedTotal = total * 0.9;
    console.log("ახალი ჯამი:", discountedTotal.toFixed(2));
}

// 3. პალინდრომი
console.log("\n3. პალინდრომი");

let words = ["level", "anna", "hello"];

for (let j = 0; j < words.length; j++) {
    let word = words[j];
    let reversed = "";

    // სიტყვას ბოლოდან დასაწყისისკენ ვაწყობთ.
    for (let i = word.length - 1; i >= 0; i--) {
        reversed += word[i];
    }

    if (word === reversed) {
        console.log(`${word}: პალინდრომია`);
    } else {
        console.log(`${word}: არ არის პალინდრომი`);
    }
}

// 4. ხმოვნების მთვლელი
console.log("\n4. ხმოვნების მთვლელი");

let text = "JavaScript is awesome";
let vowels = "aeiou";
let lowerText = text.toLowerCase();
let vowelCount = 0;

for (let i = 0; i < lowerText.length; i++) {
    if (vowels.includes(lowerText[i])) {
        vowelCount++;
    }
}

console.log("ხმოვნების რაოდენობა:", vowelCount);

// 5. გამოცდის შედეგები
console.log("\n5. გამოცდის შედეგები");

let scores = [45, 78, 51, 90, 33, 67, 100, 50];
let passed = 0;
let failed = 0;
let totalScore = 0;
let maxScore = scores[0];

for (let i = 0; i < scores.length; i++) {
    let score = scores[i];

    if (score >= 51) {
        passed++;
    } else {
        failed++;
    }

    totalScore += score;

    if (score > maxScore) {
        maxScore = score;
    }
}

let averageScore = totalScore / scores.length;

console.log(`ჩააბარა: ${passed}, ვერ ჩააბარა: ${failed}, საშუალო ქულა: ${averageScore}, ყველაზე მაღალი ქულა: ${maxScore}`);

// 6. დუბლიკატების გაწმენდა
console.log("\n6. დუბლიკატების გაწმენდა");

let guests = ["nika", "luka", "nika", "mariami", "luka", "giorgi", "nika"];
let guestSet = new Set(guests);
let uniqueGuests = [...guestSet];
let duplicateCount = guests.length - uniqueGuests.length;

console.log("უნიკალური სტუმრები:", uniqueGuests);
console.log("დუბლიკატების რაოდენობა:", duplicateCount);

// 7. ორი სია, ერთი
console.log("\n7. ორი სია, ერთი");

let team1 = ["nika", "luka", "mariami"];
let team2 = ["luka", "giorgi", "nino"];

let combinedTeam = [...team1, ...team2];
let teamSet = new Set(combinedTeam);
let uniqueTeam = [...teamSet];

console.log("გაერთიანებული გუნდი:", uniqueTeam);

// 8. ლუწი და კენტი ჯამები
console.log("\n8. ლუწი და კენტი ჯამები");

let nums = [3, 8, 15, 22, 7, 10, 41];
let evenSum = 0;
let oddSum = 0;

for (let i = 0; i < nums.length; i++) {
    let num = nums[i];

    if (num % 2 === 0) {
        evenSum += num;
    } else {
        oddSum += num;
    }
}

console.log("ლუწი რიცხვების ჯამი:", evenSum);
console.log("კენტი რიცხვების ჯამი:", oddSum);

// 9. ბონუსი: გამოიცანი, მერე გაუშვი
console.log("\n9. ბონუსი: გამოიცანი, მერე გაუშვი");

// 9.1 მოსალოდნელი შედეგი: 0, 1, 2, 3, 4.
console.log("პირველი ციკლი:");
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// 9.2 მოსალოდნელი შედეგი: 10, 7, 4, 1.
console.log("მეორე ციკლი:");
for (let i = 10; i > 0; i -= 3) {
    console.log(i);
}

// 9.3 მოსალოდნელი შედეგი: 1, 2, 3, undefined.
console.log("მესამე ციკლი:");
let arr = [1, 2, 3];
for (let i = 0; i <= arr.length; i++) {
    console.log(arr[i]);
}

// მესამე ციკლში დამატებით იბეჭდება undefined.
// arr.length არის 3, მაგრამ მასივის ინდექსებია 0, 1 და 2.
// <= პირობის გამო ციკლი i = 3 შემთხვევაშიც სრულდება.
// arr[3] არ არსებობს, ამიტომ მისი მნიშვნელობაა undefined.
// სწორი პირობა ამ შემთხვევაში იქნება i < arr.length.
