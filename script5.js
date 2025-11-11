/*
🧩 Завдання 5 — Контекст та bind
Опис: Створи об'єкт counter, передай його метод у змінну без bind, потім виправ контекст.
*/

// Завдання 5

const counter = {
  count: 0,
  increment() {
    this.count++;
    console.log("Додано");
  },
  decrement() {
    this.count--;
    console.log("Віднято");
  },
  show() {
    console.log(this.count);
  },
};

// Викличте кілька разів increment()
// Передайте метод increment у змінну inc
// Викличте inc() двічі
// Виправте, якщо не працює

//Працює
counter.increment();
counter.increment();
counter.increment();

//Без .bind не працює "TypeError: inc is not a function"
let inc = counter.increment.bind(counter);
inc();
inc();

