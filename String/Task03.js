// задача на сжатие строки
function compressString(s) {
    if (!s) return '';

    let compressed = '';
    let count = 1;

    for (let i = 1; i < s.length; i++) {
        if (s[i] === s[i - 1]) {
            count++;
        } else {
            compressed += s[i - 1] + count;
            count = 1;
        }
    }

    // Добавляем последнюю букву и её количество
    compressed += s[s.length - 1] + count;

    return compressed;
}

console.log(compressString('AAABBCCCFAAAVVVDDD')); // Вывод: A3B2C3F1A3V3D3
