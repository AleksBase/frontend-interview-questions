const debounce = (cb, ms) => {
    let timer;

    return (...args) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            cb.apply(this, args);
        }, ms);
    };
};

const deb = debounce((v) => console.log(v), 2000);
deb('Вывод значения');
