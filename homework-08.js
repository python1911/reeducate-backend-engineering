// საშინაო დავალება - ლექცია 8
// re:educate - Backend Engineering

// ამოცანები დამოუკიდებლად მუშაობს, ამიტომ შედეგები შეიძლება სხვადასხვა რიგით დაიბეჭდოს.

// 1. უკუთვლა
function countdown(sec) {
    const interval = setInterval(() => {
        console.log("1. უკუთვლა:", sec);
        sec--;

        if (sec === 0) {
            clearInterval(interval);
            console.log("დრო ამოიწურა");
        }
    }, 1000);
}

countdown(5);

// 2. შემთხვევითი რიცხვი 1-დან 5-მდე
function findNumber(number) {
    const interval = setInterval(() => {
        let randomNumber = Math.floor(Math.random() * 5) + 1;
        console.log("2. შემთხვევითი რიცხვი:", randomNumber);

        if (randomNumber === number) {
            clearInterval(interval);
            console.log("დაემთხვა!");
        }
    }, 1000);
}

findNumber(3);

// 3. callback
console.log("\n3. callback");

function checkNumber(n, callback) {
    if (n > 50) {
        callback();
    } else {
        console.log("n ნაკლებია");
    }
}

function showMessage() {
    console.log("n მეტია 50-ზე");
}

checkNumber(80, showMessage);
checkNumber(20, showMessage);

// 4. პირველი სამი მომხმარებელი
const usersAPI = "https://jsonplaceholder.typicode.com/users";

// 4.1. .then / .catch
function getUsersThen(api) {
    return fetch(api)
        .then((res) => {
            if (!res.ok) {
                throw new Error("HTTP " + res.status);
            }
            return res.json();
        })
        .then((users) => users.slice(0, 3));
}

getUsersThen(usersAPI)
    .then((users) => console.log("\n4.1. .then / .catch:", users))
    .catch((error) => console.log("4.1. შეცდომა:", error.message));

// 4.2. async / await
async function getUsersAsync(api) {
    const res = await fetch(api);

    if (!res.ok) {
        throw new Error("HTTP " + res.status);
    }

    const users = await res.json();
    return users.slice(0, 3);
}

async function showUsers() {
    try {
        const users = await getUsersAsync(usersAPI);
        console.log("\n4.2. async / await:", users);
    } catch (error) {
        console.log("4.2. შეცდომა:", error.message);
    }
}

showUsers();

// 5. ასაკის მიხედვით დაჯგუფება reduce-ით
let people = [
    { name: "Giorgi", age: 25 },
    { name: "Nika", age: 15 },
    { name: "Mariam", age: 30 },
    { name: "Luka", age: 17 },
];

let groups = people.reduce((total, person) => {
    if (person.age >= 18) {
        total.adults.push(person);
    } else {
        total.minors.push(person);
    }

    return total;
}, { adults: [], minors: [] });

console.log("\n5. ასაკის მიხედვით დაჯგუფება:", groups);

// 6. ორი Promise და try/catch
async function handlePromises() {
    try {
        const firstPromise = new Promise((resolve) => {
            setTimeout(() => {
                resolve("მზადაა");
            }, 1000);
        });

        const result = await firstPromise;
        console.log("\n6. პირველი Promise:", result);

        const secondPromise = Promise.reject("შეცდომა");
        await secondPromise;
    } catch (error) {
        console.log("6. მეორე Promise:", error);
    }
}

handlePromises();

// 7. მხოლოდ უარყოფილი Promise-ები
const promises = [
    Promise.resolve(1),
    Promise.reject(2),
    Promise.resolve(3),
    Promise.reject(4),
];

Promise.allSettled(promises).then((results) => {
    let rejected = results.filter((item) => item.status === "rejected");
    console.log("\n7. მხოლოდ rejected:", rejected);
});

// 8. პირველი მომხმარებელი და პირველი პოსტი
async function getFirstUser() {
    const res = await fetch(usersAPI);

    if (!res.ok) {
        throw new Error("HTTP " + res.status);
    }

    const users = await res.json();
    return users[0];
}

async function getFirstPost() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!res.ok) {
        throw new Error("HTTP " + res.status);
    }

    const posts = await res.json();
    return posts[0];
}

Promise.all([getFirstUser(), getFirstPost()])
    .then((results) => console.log("\n8. პირველი მომხმარებელი და პირველი პოსტი:", results))
    .catch((error) => console.log("8. შეცდომა:", error.message));

// 9. Promise.race და Promise.all
const promise1 = new Promise((resolve) => {
    setTimeout(() => resolve("პირველი"), 1000);
});

const promise2 = new Promise((resolve) => {
    setTimeout(() => resolve("მეორე"), 2000);
});

const promise3 = new Promise((resolve) => {
    setTimeout(() => resolve("მესამე"), 3000);
});

const tasks = [promise1, promise2, promise3];

Promise.race(tasks).then((result) => {
    console.log("\n9. პირველი დასრულდა:", result);
});

Promise.all(tasks).then((results) => {
    console.log("\n9. ყველა შედეგი:", results);
});
