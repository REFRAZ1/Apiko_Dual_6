/*
🧩 Завдання 2 — Використання call
Опис: Створи функцію introduce і виклич її з переданим контекстом через call.
*/

// Завдання 2

function introduce() {
    console.log(`Привіт, мене звати ${this.name} і мені ${this.age} років.`);
}

const person = {
    name: "",
    age: 0,
};

// Викличте introduce з контекстом person
introduce.call(person);