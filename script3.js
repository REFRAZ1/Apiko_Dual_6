/*
Завдання 3 — Використання apply
Опис: Створи функцію showFullNameAndCity, яка приймає surname і city. Виклич її з контекстом user через apply.

*/

// Завдання 3

function showFullNameAndCity(surname, city) {
  console.log(`Салом бродяга, ситуація значить така.\n
Живу я значить в ${city}, звати мене ${this.name}, ну а прізвище ${surname}`)
}

const user = {
  name: "Ерен",
};

// Викличте showFullName через apply та передайте масив аргументів

showFullNameAndCity.apply(user, ["Єгер", "Шиганшіні"]);