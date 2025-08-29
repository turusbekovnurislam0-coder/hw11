let name = "Алекс";
let age = 20;
let isStudent = true;

console.log("Тип переменной name:", typeof name);
console.log("Тип переменной age:", typeof age);
console.log("Тип переменной isStudent:", typeof isStudent);

if (age < 18) {
  console.log("Ты ещё школьник");
} else if (age >= 18 && age <= 25) {
  console.log("Ты студент");
} else {
  console.log("Ты взрослый человек");
}

const fruits = ["яблоко", "банан", "груша"];

console.log("Вывод через for:");
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

console.log("Вывод через for...of:");
for (let fruit of fruits) {
  console.log(fruit);
}

let person = {
  name: "Алекс",
  age: 20,
  city: "Москва",
  isStudent: true,
};

console.log("Обход объекта через for...in:");
for (let key in person) {
  console.log(key, ":", person[key]);
}

for (let i = 1; i <= 100; i++) {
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

const sum = (a, b) => {
  return a + b;
};
console.log("Сумма 5 + 7 =", sum(5, 7));

const greet = function () {
  console.log("Привет, мир!");
};
greet();

const makeMultiplier = (multiplier) => {
  return function (number) {
    return number * multiplier;
  };
};
const double = makeMultiplier(2);
console.log("double(5) =", double(5));

const doSomething = (callback) => {
  callback();
};

doSomething(function () {
  console.log("Я — колбэк!");
});