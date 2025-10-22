const memo = (fn) => {
    const cache = new Map();

    return function (...args) {
        const stringArgs = JSON.stringify(...args);

        if (cache.has(stringArgs)) {
            console.log('from cache');
            return cache.get(stringArgs);
        }

        const result = fn(...args);
        cache.set(stringArgs, result);
        return result;
    };
};

const count = (a, b) => {
    return a + b;
};

const memoCount = memo(count);

console.log(memoCount(1, 2)); // 3 (вызов count)
