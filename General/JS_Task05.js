const counter = () => {
    let count = 0;
    return function inner() {
        count++;
        return count;
    };
};

const func = counter();
console.log(counter());
console.log(counter());
console.log(counter());
