function capitalize(input) {
    return input
        .split(' ')
        .map((word) => {
            const [first, ...rest] = word.split('');
            return first.toUpperCase() + rest.join('');
        })
        .join(' ');
}

console.log(capitalize('А роза упала на лапу Азора')); // А Роза Упала На Лапу Азора
