console.log(x);
var x = 5;

// console.log(y);
// let y = 10;

console.log(z);
const z = 15;

// function greet() {
//     console.log('Привет1!');
// }

const self = this;
console.log('🔥 -> greet -> self:', self);

const greet = function () {
    console.log('Привет2!');
};

// const greet = () => {
//     console.log('Привет3!');
// };

greet();
