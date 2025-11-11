/*
🧩 Завдання 4 — bind для часткового застосування
Опис: Створи функцію multiply, потім зроби копії double і triple з “попередньо заповненим” аргументом.
*/

// Завдання 4 Варіант який прийшов в голову

function multiply(a, b) {
    console.log(a * b);
    double(a * b)
}

function double(sum) {
    console.log(sum * 2);
    triple(sum * 2)
}

function triple(sum) {
    console.log( sum * 3);
}

// Створіть функції double та triple, які подвоюють і потроюють відповідно

// Перевірте роботу функцій у консоль
let set = multiply(2,2);

