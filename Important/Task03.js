// Превратить многомерный массив в плоский одномерный

// const flatten = (arr) => {
//     console.log('🔥 -> flatten -> arr:', arr);
//     const result = [];

//     arr.forEach((el) => {
//         Array.isArray(el) ? result.push(...flatten(el)) : result.push(el);
//     });

//     return result;
// };

// const flatten = (arr) => {
//     return arr
//         .toString()
//         .split(',')
//         .map((item) => +item);
// };

const flatten = (arr) => {
    const result = [];
    arr.forEach((item) => {
        Array.isArray(item) ? result.push(...flatten(item)) : result.push(item);
    });
    return result;
};

console.log(flatten([1, 2, [3, 4], [[5, [6]]], 7, 8, 20])); // [1,2,3,4,5,6,7,8]
