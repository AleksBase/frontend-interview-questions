// Напишите функцию sortFn(arr1, arr2, keyFn), которая принимает на вход два массива объектов arr1 и
// arr2, а также функцию keyFn, возвращающую уникальный ключ для каждого объекта. Функция sortFn
// должна вернуть новый массив, содержащий только те объекты из arr1, у которых ключ (полученный с
// помощью keyFn) отсутствует в массиве arr2.

const sortFn = (arr1, arr2, fn) => {
    const keyArr2 = [...new Set(arr2.map(fn))];
    console.log('🔥 -> sortFn -> keyArr2:', keyArr2);

    return arr1.filter((item) => !keyArr2.includes(item.id));
};

const array = [{id: 1}, {id: 3}, {id: 4, name: 'bob'}];
const array2 = [{id: 2}, {id: 3, name: 'bob'}, {id: 5}];
console.log(sortFn(array, array2, (item) => item.name)); // [{id: 1}, {id: 4}]
