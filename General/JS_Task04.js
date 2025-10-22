const uniqueValues = (arr) => {
    // const newArr = new Set(arr);
    // return [...newArr];

    // const newArr = [];
    // arr.forEach((item) => {
    //     if (!newArr.includes(item)) {
    //         newArr.push(item);
    //     }
    // });
    // return newArr;

    const obj = arr.reduce((acc, item) => {
        acc[item] = true;
        return acc;
    }, {});
    return Object.keys(obj);
};

console.log(uniqueValues([1, 5, 3, 4, 5, 6, 7, 8, 8, 6]));
