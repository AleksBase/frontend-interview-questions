// Вывести строки, в которых есть подстрока substring

const fuzzySearch = (substring, arr) => {
    return arr.filter((string) => {
        return string.includes(substring);
    });
};

console.log(fuzzySearch('am', ['fuzzy', 'maskva', 'mama', 'search', 'am', 'utility']));
