// нужно запомнить что ключи объектов всегда преобразуются в строки, кроме symbol
const obj = new Object();

obj[1] = 11;
console.log('🔥 -> obj:', obj);
obj['1'] = 22;
obj.w = 44;

console.log('🔥 -> obj:', obj);

console.log(obj[1]);
console.log(obj['1']);
