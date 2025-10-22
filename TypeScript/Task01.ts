// obj - это обьект, key - ключ, который должен быть только ключом, который есть в этом обьекте
// нужно типизировать

const user = {
    name: 'Алекс',
    age: 35,
    isAdmin: false,
};

const getObjField = <T, K extends keyof T>(obj: T, key: K) => {
    return obj[key];
};

getObjField(user, 'name');
getObjField(user, 'phone'); // error

/**
 Типизировать функцию, чтобы она могла принимать только обьекты с полем length
*/

interface IGetLength {
    length: number;
}

const getLength = (data: IGetLength) => {
    return data.length;
};

getLength([1, 2, 3]); // ok
getLength({length: 777}); // ok
getLength({key: 1}); // error
