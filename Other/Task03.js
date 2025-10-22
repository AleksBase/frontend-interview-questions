// выведет 2 (3 элемент массива)
let [, , last1] = new Array(1, 1, 2, 2, 3);
console.log(last1);
// выведет 3 (3 уникальный элемент коллекции)
let [, , last2] = new Set([1, 1, 2, 2, 3]);
console.log(last2);
