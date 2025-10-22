const obj = {
    name: 'Nik',
    age: 25,
};

// type MYType = any;
// Вместо any нужный тип
type MYType = keyof typeof obj;
//---------

/** Тут не должно быть ошибок типов */

const var1: MYType = 'name';

const var2: MYType = 'age';

//----------

/** Тут должны быть ошибки типов */

const var3: MYType = 'test';

const var4: MYType = 25;
