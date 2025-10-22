/**
    Получив массив строк strs, сгруппируйте анаграммы вместе. Вы можете вернуть ответ в любом порядке.
    Анаграмма - это слово или фраза, образованные путем перестановки букв другого слова или фразы. tea => eat
*/
const groupAnagrams = (arr) => {
    const mapa = {};

    arr.forEach((el) => {
        const sorted = el.toLowerCase().split('').sort().join('');

        if (!mapa[sorted]) mapa[sorted] = [];

        mapa[sorted].push(el);
    });

    return Object.values(mapa);
};

console.log(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])); // [ [ 'eat', 'tea', 'ate' ], [ 'tan', 'nat' ], [ 'bat' ] ]
