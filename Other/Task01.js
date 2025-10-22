function findZero(array) {
    const sum = [];
    for (let i = 0; i < array.length; i++) {
        for (let j = i + 1; j < array.length; j++) {
            if (array[i] + array[j] === 0) {
                sum.push([i, j]);
            }
        }
    }
    return sum.length ? sum : null;
}

console.log(findZero([1, 0, 3, -1]));
console.log(findZero([1, 0, 3, -1, 8, 7, -3]));
console.log(findZero([1, 0, 3, 2, 8, 7, -5]));
